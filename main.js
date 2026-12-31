(function(){
'use strict';
var $p;
var $fileLevelThis = this;
var $getOwnPropertyDescriptors = (Object.getOwnPropertyDescriptors || (() => {
  var ownKeysFun;
  if ((((typeof Reflect) !== "undefined") && Reflect.ownKeys)) {
    ownKeysFun = Reflect.ownKeys;
  } else {
    var getOwnPropertySymbols = (Object.getOwnPropertySymbols || ((o) => []));
    ownKeysFun = ((o) => Object.getOwnPropertyNames(o).concat(getOwnPropertySymbols(o)));
  }
  return ((o) => {
    var ownKeys = ownKeysFun(o);
    var descriptors = ({});
    var len = (ownKeys.length | 0);
    var i = 0;
    while ((i !== len)) {
      var key = ownKeys[i];
      Object.defineProperty(descriptors, key, ({
        "configurable": true,
        "enumerable": true,
        "writable": true,
        "value": Object.getOwnPropertyDescriptor(o, key)
      }));
      i = ((i + 1) | 0);
    }
    return descriptors;
  });
})());
function $Char(c) {
  this.c = c;
}
$p = $Char.prototype;
$p.toString = (function() {
  return String.fromCharCode(this.c);
});
function $Long(lo, hi) {
  this.l = lo;
  this.h = hi;
}
$p = $Long.prototype;
$p.toString = (function() {
  return $s_RTLong__toString__I__I__T(this.l, this.h);
});
function $noIsInstance(arg0) {
  throw new TypeError("Cannot call isInstance() on a Class representing a JS trait/object");
}
function $objectClone(arg0) {
  return Object.create(Object.getPrototypeOf(arg0), $getOwnPropertyDescriptors(arg0));
}
function $objectOrArrayClone(arg0) {
  return (arg0.$classData.Z ? arg0.i() : $objectClone(arg0));
}
function $objectGetClass(arg0) {
  switch ((typeof arg0)) {
    case "string": {
      return $d_T.l();
    }
    case "number": {
      if ($isInt(arg0)) {
        if ((((arg0 << 24) >> 24) === arg0)) {
          return $d_jl_Byte.l();
        } else if ((((arg0 << 16) >> 16) === arg0)) {
          return $d_jl_Short.l();
        } else {
          return $d_jl_Integer.l();
        }
      } else if ($isFloat(arg0)) {
        return $d_jl_Float.l();
      } else {
        return $d_jl_Double.l();
      }
    }
    case "boolean": {
      return $d_jl_Boolean.l();
    }
    case "undefined": {
      return $d_jl_Void.l();
    }
    default: {
      if ((arg0 instanceof $Long)) {
        return $d_jl_Long.l();
      } else if ((arg0 instanceof $Char)) {
        return $d_jl_Character.l();
      } else if ((!(!(arg0 && arg0.$classData)))) {
        return arg0.$classData.l();
      } else {
        return null;
      }
    }
  }
}
function $objectClassName(arg0) {
  switch ((typeof arg0)) {
    case "string": {
      return "java.lang.String";
    }
    case "number": {
      if ($isInt(arg0)) {
        if ((((arg0 << 24) >> 24) === arg0)) {
          return "java.lang.Byte";
        } else if ((((arg0 << 16) >> 16) === arg0)) {
          return "java.lang.Short";
        } else {
          return "java.lang.Integer";
        }
      } else if ($isFloat(arg0)) {
        return "java.lang.Float";
      } else {
        return "java.lang.Double";
      }
    }
    case "boolean": {
      return "java.lang.Boolean";
    }
    case "undefined": {
      return "java.lang.Void";
    }
    default: {
      if ((arg0 instanceof $Long)) {
        return "java.lang.Long";
      } else if ((arg0 instanceof $Char)) {
        return "java.lang.Character";
      } else if ((!(!(arg0 && arg0.$classData)))) {
        return arg0.$classData.N;
      } else {
        return null.qJ();
      }
    }
  }
}
function $dp_codePointAt__I__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__codePointAt__I__I(instance, x0);
  } else {
    return instance.qH(x0);
  }
}
function $dp_compareTo__O__I(instance, x0) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__compareTo__O__I(instance, x0);
    }
    case "number": {
      return $f_jl_Double__compareTo__O__I(instance, x0);
    }
    case "boolean": {
      return $f_jl_Boolean__compareTo__O__I(instance, x0);
    }
    default: {
      if ((instance instanceof $Long)) {
        return $f_jl_Long__compareTo__O__I(instance.l, instance.h, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__compareTo__O__I(instance.c, x0);
      } else {
        return instance.oJ(x0);
      }
    }
  }
}
function $dp_compareTo__T__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__compareTo__T__I(instance, x0);
  } else {
    return instance.qI(x0);
  }
}
function $dp_equals__O__Z(instance, x0) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__equals__O__Z(instance, x0);
    }
    case "number": {
      return $f_jl_Double__equals__O__Z(instance, x0);
    }
    case "boolean": {
      return $f_jl_Boolean__equals__O__Z(instance, x0);
    }
    case "undefined": {
      return $f_jl_Void__equals__O__Z(instance, x0);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.m(x0);
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__equals__O__Z(instance.l, instance.h, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__equals__O__Z(instance.c, x0);
      } else {
        return $c_O.prototype.m.call(instance, x0);
      }
    }
  }
}
function $dp_hashCode__I(instance) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__hashCode__I(instance);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(instance);
    }
    case "boolean": {
      return $f_jl_Boolean__hashCode__I(instance);
    }
    case "undefined": {
      return $f_jl_Void__hashCode__I(instance);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.p();
      } else if ((instance instanceof $Long)) {
        return $f_jl_Long__hashCode__I(instance.l, instance.h);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I(instance.c);
      } else {
        return $c_O.prototype.p.call(instance);
      }
    }
  }
}
function $dp_repeat__I__T(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__repeat__I__T(instance, x0);
  } else {
    return instance.qM(x0);
  }
}
function $dp_split__T__I__AT(instance, x0, x1) {
  if (((typeof instance) === "string")) {
    return $f_T__split__T__I__AT(instance, x0, x1);
  } else {
    return instance.qN(x0, x1);
  }
}
function $dp_toString__T(instance) {
  return ((instance === (void 0)) ? "undefined" : instance.toString());
}
function $checkIntDivisor(arg0) {
  if ((arg0 === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  } else {
    return arg0;
  }
}
function $doubleToInt(arg0) {
  return ((arg0 > 2147483647) ? 2147483647 : ((arg0 < (-2147483648)) ? (-2147483648) : (arg0 | 0)));
}
function $cToS(arg0) {
  return String.fromCharCode(arg0);
}
var $fpBitsDataView = new DataView(new ArrayBuffer(8));
function $floatToBits(arg0) {
  var dataView = $fpBitsDataView;
  dataView.setFloat32(0, arg0, true);
  return dataView.getInt32(0, true);
}
function $floatFromBits(arg0) {
  var dataView = $fpBitsDataView;
  dataView.setInt32(0, arg0, true);
  return dataView.getFloat32(0, true);
}
function $doubleToBits(arg0) {
  var dataView = $fpBitsDataView;
  return $s_RTLong__fromDoubleBits__D__O__J(arg0, dataView);
}
function $doubleFromBits(arg0) {
  var dataView = $fpBitsDataView;
  return $s_RTLong__bitsToDouble__I__I__O__D(arg0.l, arg0.h, dataView);
}
function $resolveSuperRef(arg0, arg1) {
  var getPrototypeOf = Object.getPrototyeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var superProto = arg0.prototype;
  while ((superProto !== null)) {
    var desc = getOwnPropertyDescriptor(superProto, arg1);
    if ((desc !== (void 0))) {
      return desc;
    }
    superProto = getPrototypeOf(superProto);
  }
}
function $superGet(arg0, arg1, arg2) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var getter = desc.get;
    return ((getter !== (void 0)) ? getter.call(arg1) : getter.value);
  }
}
function $superSet(arg0, arg1, arg2, arg3) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var setter = desc.set;
    if ((setter !== (void 0))) {
      setter.call(arg1, arg3);
      return (void 0);
    }
  }
  throw new TypeError((("super has no setter '" + arg2) + "'."));
}
function $arraycopyGeneric(arg0, arg1, arg2, arg3, arg4) {
  if (((arg0 !== arg2) || (((arg3 - arg1) >>> 0) > (arg4 >>> 0)))) {
    for (var i = 0; (i < arg4); i = ((i + 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  } else {
    for (var i = ((arg4 - 1) | 0); (i >= 0); i = ((i - 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  }
}
var $lastIDHash = 0;
var $idHashCodeMap = new WeakMap();
function $systemIdentityHashCode(obj) {
  switch ((typeof obj)) {
    case "string": {
      return $f_T__hashCode__I(obj);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(obj);
    }
    case "bigint": {
      var biHash = 0;
      if ((obj < BigInt(0))) {
        obj = (~obj);
      }
      while ((obj !== BigInt(0))) {
        biHash = (biHash ^ Number(BigInt.asIntN(32, obj)));
        obj = (obj >> BigInt(32));
      }
      return biHash;
    }
    case "boolean": {
      return (obj ? 1231 : 1237);
    }
    case "undefined": {
      return 0;
    }
    case "symbol": {
      var description = obj.description;
      return ((description === (void 0)) ? 0 : $f_T__hashCode__I(description));
    }
    default: {
      if ((obj === null)) {
        return 0;
      } else {
        var hash = $idHashCodeMap.get(obj);
        if ((hash === (void 0))) {
          hash = (($lastIDHash + 1) | 0);
          $lastIDHash = hash;
          $idHashCodeMap.set(obj, hash);
        }
        return hash;
      }
    }
  }
}
function $isByte(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 24) >> 24) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isShort(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 16) >> 16) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isInt(arg0) {
  return ((((typeof arg0) === "number") && ((arg0 | 0) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isFloat(arg0) {
  return (((typeof arg0) === "number") && ((arg0 !== arg0) || (Math.fround(arg0) === arg0)));
}
function $bC(arg0) {
  return new $Char(arg0);
}
var $bC0 = $bC(0);
function $bL(arg0, arg1) {
  return new $Long(arg0, arg1);
}
var $bL0 = $bL(0, 0);
function $uC(arg0) {
  return ((arg0 === null) ? 0 : arg0.c);
}
function $uJ(arg0) {
  return ((arg0 === null) ? $bL0 : arg0);
}
function $ct_O__($thiz) {
  return $thiz;
}
/** @constructor */
function $c_O() {
}
$p = $c_O.prototype;
$p.constructor = $c_O;
/** @constructor */
function $h_O() {
}
$h_O.prototype = $p;
$p.p = (function() {
  return $systemIdentityHashCode(this);
});
$p.m = (function(that) {
  return (this === that);
});
$p.t = (function() {
  var i = this.p();
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.toString = (function() {
  return this.t();
});
function $ac_O(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = null;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_O.prototype = new $h_O();
$p.constructor = $ac_O;
$p.r = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.i = (function() {
  return new $ac_O(this.a.slice());
});
function $ah_O() {
}
$ah_O.prototype = $p;
function $ac_Z(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = false;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_Z.prototype = new $h_O();
$p.constructor = $ac_Z;
$p.r = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.i = (function() {
  return new $ac_Z(this.a.slice());
});
function $ac_C(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Uint16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_C.prototype = new $h_O();
$p.constructor = $ac_C;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_C(this.a.slice());
});
function $ac_B(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int8Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_B.prototype = new $h_O();
$p.constructor = $ac_B;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_B(this.a.slice());
});
function $ac_S(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_S.prototype = new $h_O();
$p.constructor = $ac_S;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_S(this.a.slice());
});
function $ac_I(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_I.prototype = new $h_O();
$p.constructor = $ac_I;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_I(this.a.slice());
});
function $ac_J(arg) {
  if (((typeof arg) === "number")) {
    arg = (arg << 1);
    this.a = new Int32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_J.prototype = new $h_O();
$p.constructor = $ac_J;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray((srcPos << 1), (((srcPos + length) | 0) << 1)), (destPos << 1));
});
$p.i = (function() {
  return new $ac_J(this.a.slice());
});
function $ac_F(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_F.prototype = new $h_O();
$p.constructor = $ac_F;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_F(this.a.slice());
});
function $ac_D(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float64Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_D.prototype = new $h_O();
$p.constructor = $ac_D;
$p.r = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.i = (function() {
  return new $ac_D(this.a.slice());
});
function $TypeData() {
  this.C = (void 0);
  this.n = null;
  this.O = null;
  this.B = null;
  this.D = 0;
  this.z = null;
  this.E = "";
  this.L = (void 0);
  this.A = (void 0);
  this.F = (void 0);
  this.w = (void 0);
  this.J = false;
  this.N = "";
  this.X = false;
  this.Y = false;
  this.Z = false;
  this.I = (void 0);
}
$p = $TypeData.prototype;
$p.p = (function(zero, arrayEncodedName, displayName, arrayClass, typedArrayClass) {
  this.n = ({});
  this.z = zero;
  this.E = arrayEncodedName;
  var self = this;
  this.F = ((that) => (that === self));
  this.N = displayName;
  this.X = true;
  this.I = ((obj) => false);
  if ((arrayClass !== (void 0))) {
    this.A = new $TypeData().y(this, arrayClass, typedArrayClass, (arrayEncodedName === "J"));
  }
  return this;
});
$p.i = (function(kindOrCtor, fullName, ancestors, isInstance) {
  var internalName = Object.getOwnPropertyNames(ancestors)[0];
  this.n = ancestors;
  this.E = (("L" + fullName) + ";");
  this.F = ((that) => (!(!that.n[internalName])));
  this.J = (kindOrCtor === 2);
  this.N = fullName;
  this.Y = (kindOrCtor === 1);
  this.I = (isInstance || ((obj) => (!(!((obj && obj.$classData) && obj.$classData.n[internalName])))));
  if (((typeof kindOrCtor) !== "number")) {
    kindOrCtor.prototype.$classData = this;
  }
  return this;
});
$p.y = (function(componentData, arrayClass, typedArrayClass, isLongArray, isAssignableFromFun) {
  arrayClass.prototype.$classData = this;
  var name = ("[" + componentData.E);
  this.C = arrayClass;
  this.n = ({
    x: 1,
    a: 1
  });
  this.O = componentData;
  this.B = componentData;
  this.D = 1;
  this.E = name;
  this.N = name;
  this.Z = true;
  var self = this;
  this.F = (isAssignableFromFun || ((that) => (self === that)));
  this.w = (isLongArray ? ((array) => {
    var len = (array.length | 0);
    var result = new arrayClass(len);
    var u = result.a;
    for (var i = 0; (i < len); i = ((i + 1) | 0)) {
      var srcElem = array[i];
      u[(i << 1)] = srcElem.l;
      u[(((i << 1) + 1) | 0)] = srcElem.h;
    }
    return result;
  }) : (typedArrayClass ? ((array) => new arrayClass(new typedArrayClass(array))) : ((array) => new arrayClass(array))));
  this.I = ((obj) => (obj instanceof arrayClass));
  return this;
});
$p.a = (function(componentData) {
  function ArrayClass(arg) {
    if (((typeof arg) === "number")) {
      this.a = new Array(arg);
      for (var i = 0; (i < arg); (i++)) {
        this.a[i] = null;
      }
    } else {
      this.a = arg;
    }
  }
  var $p = ArrayClass.prototype = new $ah_O();
  $p.constructor = ArrayClass;
  $p.r = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
  });
  $p.i = (function() {
    return new ArrayClass(this.a.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    x: 1,
    a: 1
  });
  this.O = componentData;
  this.B = arrayBase;
  this.D = arrayDepth;
  this.E = name;
  this.N = name;
  this.Z = true;
  var isAssignableFromFun = ((that) => {
    var thatDepth = that.D;
    return ((thatDepth === arrayDepth) ? arrayBase.F(that.B) : ((thatDepth > arrayDepth) && (arrayBase === $d_O)));
  });
  this.F = isAssignableFromFun;
  this.w = ((array) => new ArrayClass(array));
  var self = this;
  this.I = ((obj) => {
    var data = (obj && obj.$classData);
    return ((!(!data)) && ((data === self) || isAssignableFromFun(data)));
  });
  return this;
});
$p.r = (function() {
  if ((!this.A)) {
    this.A = new $TypeData().a(this);
  }
  return this.A;
});
$p.l = (function() {
  if ((!this.L)) {
    this.L = new $c_jl_Class(this);
  }
  return this.L;
});
$p.R = (function(that) {
  return ((this === that) || this.F(that));
});
$p.S = (function() {
  return (this.P ? this.P.l() : null);
});
$p.Q = (function() {
  return (this.O ? this.O.l() : null);
});
$p.U = (function(length) {
  if ((this === $d_V)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  return new (this.r().C)(length);
});
function $isArrayOf_O(obj, depth) {
  var data = (obj && obj.$classData);
  if ((!data)) {
    return false;
  } else {
    var arrayDepth = data.D;
    return ((arrayDepth === depth) ? (!data.B.X) : (arrayDepth > depth));
  }
}
function $isArrayOf_Z(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_Z))));
}
function $isArrayOf_C(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_C))));
}
function $isArrayOf_B(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_B))));
}
function $isArrayOf_S(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_S))));
}
function $isArrayOf_I(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_I))));
}
function $isArrayOf_J(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_J))));
}
function $isArrayOf_F(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_F))));
}
function $isArrayOf_D(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_D))));
}
var $d_O = new $TypeData();
$d_O.n = ({});
$d_O.E = "Ljava.lang.Object;";
$d_O.F = ((that) => (!that.X));
$d_O.N = "java.lang.Object";
$d_O.I = ((obj) => (obj !== null));
$d_O.A = new $TypeData().y($d_O, $ac_O, (void 0), false, ((that) => {
  var thatDepth = that.D;
  return ((thatDepth === 1) ? (!that.B.X) : (thatDepth > 1));
}));
$c_O.prototype.$classData = $d_O;
var $d_V = new $TypeData().p((void 0), "V", "void", (void 0), (void 0));
var $d_Z = new $TypeData().p(false, "Z", "boolean", $ac_Z, (void 0));
var $d_C = new $TypeData().p(0, "C", "char", $ac_C, Uint16Array);
var $d_B = new $TypeData().p(0, "B", "byte", $ac_B, Int8Array);
var $d_S = new $TypeData().p(0, "S", "short", $ac_S, Int16Array);
var $d_I = new $TypeData().p(0, "I", "int", $ac_I, Int32Array);
var $d_J = new $TypeData().p($bL0, "J", "long", $ac_J, Int32Array);
var $d_F = new $TypeData().p(0.0, "F", "float", $ac_F, Float32Array);
var $d_D = new $TypeData().p(0.0, "D", "double", $ac_D, Float64Array);
var $typedArraysAreBigEndian = (new Int8Array(new Int32Array([1]).buffer)[0] === 0);
function $constArrayBuffer_B(len, encoded) {
  var buf = new ArrayBuffer(len);
  var view = new DataView(buf);
  var regularChunksEnd = ((encoded.length - 4) | 0);
  var i = 0;
  var j = 0;
  var chunk = 0;
  while (true) {
    chunk = (((encoded.charCodeAt(i) | (encoded.charCodeAt(((i + 1) | 0)) << 8)) | (encoded.charCodeAt(((i + 2) | 0)) << 16)) | (encoded.charCodeAt(((i + 3) | 0)) << 24));
    chunk = ((((chunk - 808464432) | 0) - ((chunk & 1616928864) >>> 3)) | 0);
    chunk = (((chunk & 1056980736) >>> 2) | (chunk & 4128831));
    chunk = (((chunk & 268369920) >>> 4) | (chunk & 4095));
    if ((i === regularChunksEnd)) {
      break;
    }
    view.setUint32(j, chunk, true);
    i = ((i + 4) | 0);
    j = ((j + 3) | 0);
  }
  var trailing = ((len - j) | 0);
  view.setUint8(j, chunk);
  if ((trailing !== 1)) {
    view.setUint8(((j + 1) | 0), (chunk >>> 8));
    if ((trailing === 3)) {
      view.setUint8(((j + 2) | 0), (chunk >>> 16));
    }
  }
  return buf;
}
function $constArrayBuffer_S(len, encoded) {
  var buf = $constArrayBuffer_B((len << 1), encoded);
  if ($typedArraysAreBigEndian) {
    var view = new DataView(buf);
    var i = 0;
    while ((i !== len)) {
      view.putInt16(i, view.getInt16(i, true), false);
      i = ((i + 2) | 0);
    }
  }
  return buf;
}
function $constArrayBuffer_I(len, encoded) {
  var buf = $constArrayBuffer_B((len << 2), encoded);
  if ($typedArraysAreBigEndian) {
    var view = new DataView(buf);
    var i = 0;
    while ((i !== len)) {
      view.putInt32(i, view.getInt32(i, true), false);
      i = ((i + 4) | 0);
    }
  }
  return buf;
}
function $constArrayBuffer_J(len, encoded) {
  return $constArrayBuffer_I((len << 1), encoded);
}
function $constTypedArrayU_I(len, encoded, prevMask) {
  var buf = new Int32Array(len);
  var inLen = (encoded.length | 0);
  var prev = 0;
  var i = 0;
  var j = 0;
  var v = 0;
  while ((i !== inLen)) {
    var c = encoded.charCodeAt(i);
    if ((c < 80)) {
      v = ((v | (c - 48)) << 5);
    } else {
      v = (v | (c - 93));
      prev = (((prev & prevMask) + v) | 0);
      buf[j] = prev;
      j = ((j + 1) | 0);
      v = 0;
    }
    i = ((i + 1) | 0);
  }
  return buf;
}
function $constTypedArrayS_I(len, encoded, prevMask) {
  var buf = new Int32Array(len);
  var inLen = (encoded.length | 0);
  var prev = 0;
  var i = 0;
  var j = 0;
  var v = 0;
  var first = true;
  while ((i !== inLen)) {
    var c = encoded.charCodeAt(i);
    if ((c < 80)) {
      if (first) {
        v = (((c - 48) << 27) >> 22);
        first = false;
      } else {
        v = ((v | (c - 48)) << 5);
      }
    } else {
      if (first) {
        v = (((c - 93) << 27) >> 27);
      } else {
        v = (v | (c - 93));
        first = true;
      }
      prev = (((prev & prevMask) + v) | 0);
      buf[j] = prev;
      j = ((j + 1) | 0);
    }
    i = ((i + 1) | 0);
  }
  return buf;
}
function $constArrRaw_B(len, encoded) {
  return new $ac_B(new Int8Array($constArrayBuffer_B(len, encoded)));
}
function $constArrRaw_S(len, encoded) {
  return new $ac_S(new Int16Array($constArrayBuffer_S(len, encoded)));
}
function $constArrRaw_C(len, encoded) {
  return new $ac_C(new Uint16Array($constArrayBuffer_S(len, encoded)));
}
function $constArrRaw_I(len, encoded) {
  return new $ac_I(new Int32Array($constArrayBuffer_I(len, encoded)));
}
function $constArrRaw_J(len, encoded) {
  return new $ac_J(new Int32Array($constArrayBuffer_J(len, encoded)));
}
function $constArrUVals_I(len, encoded) {
  return new $ac_I($constTypedArrayU_I(len, encoded, 0));
}
function $constArrUDiffs_I(len, encoded) {
  return new $ac_I($constTypedArrayU_I(len, encoded, (-1)));
}
function $constArrSVals_I(len, encoded) {
  return new $ac_I($constTypedArrayS_I(len, encoded, 0));
}
function $constArrSDiffs_I(len, encoded) {
  return new $ac_I($constTypedArrayS_I(len, encoded, (-1)));
}
function $constArrUVals_J(len, encoded) {
  return new $ac_J($constTypedArrayU_I((len << 1), encoded, 0));
}
function $constArrUDiffs_J(len, encoded) {
  return new $ac_J($constTypedArrayU_I((len << 1), encoded, (-1)));
}
function $constArrSVals_J(len, encoded) {
  return new $ac_J($constTypedArrayS_I((len << 1), encoded, 0));
}
function $constArrSDiffs_J(len, encoded) {
  return new $ac_J($constTypedArrayS_I((len << 1), encoded, (-1)));
}
function $p_Lfairweir_lab_Chart$__describe__Lfairweir_sim_Result__T($thiz, r) {
  return (((((r.ef.gJ + ": ") + r.aH.df) + " chat requests answered, ") + r.aH.c5) + " failed");
}
function $p_Lfairweir_lab_Chart$__niceSeconds__J__J($thiz, ms_$_lo, ms_$_hi) {
  var this$5 = $m_sci_Vector$().dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [$bL(4, 0), $bL(10, 0), $bL(20, 0), $bL(40, 0)]));
  _return: {
    var it = this$5.d();
    while (it.n()) {
      var a = it.f();
      var $x_1 = $uJ(a);
      var _$7$2_$_lo = $x_1.l;
      var _$7$2_$_hi = $x_1.h;
      var b0 = (65535 & _$7$2_$_lo);
      var b1 = ((_$7$2_$_lo >>> 16) | 0);
      var a0b0 = Math.imul(1000, b0);
      var a0b1 = Math.imul(1000, b1);
      var lo = ((a0b0 + (a0b1 << 16)) | 0);
      var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
      var hi = ((Math.imul(1000, _$7$2_$_hi) + ((c1part >>> 16) | 0)) | 0);
      if (((hi === ms_$_hi) ? ((lo >>> 0) >= (ms_$_lo >>> 0)) : (hi > ms_$_hi))) {
        var this$9 = new $c_s_Some(a);
        break _return;
      }
    }
    var this$9 = $m_s_None$();
  }
  return $uJ((this$9.g() ? $bL(60, 0) : this$9.a4()));
}
function $p_Lfairweir_lab_Chart$__line__D__D__D__D__T__T($thiz, x1, y1, x2, y2, style) {
  return (((((((((("<line class=\"" + style) + "\" x1=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, x1)) + "\" y1=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, y1)) + "\" x2=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, x2)) + "\" y2=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, y2)) + "\"/>");
}
function $p_Lfairweir_lab_Chart$__text__D__D__T__T__T($thiz, x, y, content, style) {
  return (((((((("<text class=\"" + style) + "\" x=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, x)) + "\" y=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, y)) + "\">") + content) + "</text>");
}
function $p_Lfairweir_lab_Chart$__bar__D__D__D__D__T__T($thiz, x, y, width, height, style) {
  return ((height <= 0.0) ? "" : (((((((((("<rect class=\"" + style) + "\" x=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, x)) + "\" y=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, y)) + "\" width=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, Math.max((width - 1.0), 0.5))) + "\" height=\"") + $p_Lfairweir_lab_Chart$__n__D__T($thiz, height)) + "\"/>"));
}
function $p_Lfairweir_lab_Chart$__n__D__T($thiz, v) {
  return $p_Lfairweir_lab_Chart$__trim__D__T($thiz, ($m_jl_Math$().kR((10.0 * v)) / 10.0));
}
function $p_Lfairweir_lab_Chart$__trim__D__T($thiz, v) {
  if ((v === $m_jl_Math$().kR(v))) {
    var $x_1 = $m_RTLong$().eb(v);
    var this$2_$_lo = $x_1.l;
    var this$2_$_hi = $x_1.h;
    return $m_RTLong$().kZ(this$2_$_lo, this$2_$_hi);
  } else {
    return ("" + v);
  }
}
function $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D($thiz, scenario$1, plot$1, ms_$_lo, ms_$_hi) {
  var x_$_lo = scenario$1.bO;
  var x_$_hi = scenario$1.bP;
  return (46.0 + ((((4.294967296E9 * ms_$_hi) + (ms_$_lo >>> 0.0)) / ((4.294967296E9 * x_$_hi) + (x_$_lo >>> 0.0))) * plot$1));
}
function $p_Lfairweir_lab_Chart$__y$1__Lfairweir_lab_Chart$Axes__J__D($thiz, axes$1, ms_$_lo, ms_$_hi) {
  var x_$_lo = axes$1.g8;
  var x_$_hi = axes$1.g9;
  return (22.0 + (104.0 * (1.0 - (((4.294967296E9 * ms_$_hi) + (ms_$_lo >>> 0.0)) / ((4.294967296E9 * x_$_hi) + (x_$_lo >>> 0.0))))));
}
/** @constructor */
function $c_Lfairweir_lab_Chart$() {
  this.ny = 0.0;
  this.nz = 0.0;
  this.nD = 0.0;
  this.nC = 0.0;
  this.nB = 0.0;
  this.nA = 0.0;
  this.nx = 0.0;
  this.ny = 46.0;
  this.nz = 10.0;
  this.nD = 22.0;
  this.nC = 104.0;
  this.nB = 158.0;
  this.nA = 46.0;
  this.nx = 232.0;
}
$p = $c_Lfairweir_lab_Chart$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Chart$;
/** @constructor */
function $h_Lfairweir_lab_Chart$() {
}
$h_Lfairweir_lab_Chart$.prototype = $p;
$p.oD = (function(results) {
  $m_sci_Vector$();
  var b = new $c_sci_VectorBuilder();
  var it = results.d();
  while (it.n()) {
    b.gi(it.f().eX);
  }
  var longest = $f_sc_IterableOnceOps__maxOption__s_math_Ordering__s_Option(b.eR().eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$2$2) => _$2$2.eW)), false).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$3$2) => {
    var $x_1 = _$3$2;
    return $bL($x_1.ga, $x_1.gb);
  }))), $m_s_math_Ordering$Long$());
  $m_sci_Vector$();
  var b$1 = new $c_sci_VectorBuilder();
  var it$1 = results.d();
  while (it$1.n()) {
    b$1.gi(it$1.f().fJ);
  }
  var busiest = $f_sc_IterableOnceOps__maxOption__s_math_Ordering__s_Option(b$1.eR().aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((s$2) => {
    var $x_2 = s$2;
    var x_$_lo = $x_2.fn;
    var x_$_hi = $x_2.fo;
    var $x_3 = s$2;
    var x$1_$_lo = $x_3.fl;
    var x$1_$_hi = $x_3.fm;
    var lo = ((x_$_lo + x$1_$_lo) | 0);
    var hi = ((((x_$_hi + x$1_$_hi) | 0) + (((lo >>> 0) < (x_$_lo >>> 0)) | 0)) | 0);
    return $bL(lo, hi);
  }))), $m_s_math_Ordering$Long$());
  var $x_5 = $uJ((longest.g() ? $bL(0, 0) : longest.a4()));
  var $x_4 = $p_Lfairweir_lab_Chart$__niceSeconds__J__J(this, $x_5.l, $x_5.h);
  var x$2_$_lo = $x_4.l;
  var x$2_$_hi = $x_4.h;
  var b0 = (65535 & x$2_$_lo);
  var b1 = ((x$2_$_lo >>> 16) | 0);
  var a0b0 = Math.imul(1000, b0);
  var a0b1 = Math.imul(1000, b1);
  var lo$1 = ((a0b0 + (a0b1 << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi$1 = ((Math.imul(1000, x$2_$_hi) + ((c1part >>> 16) | 0)) | 0);
  var $x_6 = $uJ((busiest.g() ? $bL(1, 0) : busiest.a4()));
  var x$3_$_lo = $x_6.l;
  var x$3_$_hi = $x_6.h;
  if (((x$3_$_hi === 0) ? ((x$3_$_lo >>> 0) > 1) : (x$3_$_hi > 0))) {
    var maxSliceTokens_$_lo = x$3_$_lo;
    var maxSliceTokens_$_hi = x$3_$_hi;
  } else {
    var maxSliceTokens_$_lo = 1;
    var maxSliceTokens_$_hi = 0;
  }
  return new $c_Lfairweir_lab_Chart$Axes(lo$1, hi$1, maxSliceTokens_$_lo, maxSliceTokens_$_hi);
});
$p.qw = (function(result, scenario, axes, width) {
  var plot = ((width - 46.0) - 10.0);
  var waitGrid = $m_sci_Vector$().dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [0.0, 0.5, 1.0])).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((share$3) => {
    var share$2 = (+share$3);
    var $x_2 = $m_RTLong$();
    var x_$_lo = axes.g8;
    var x_$_hi = axes.g9;
    var $x_1 = $x_2.eb((((4.294967296E9 * x_$_hi) + (x_$_lo >>> 0.0)) * share$2));
    var ms_$_lo = $x_1.l;
    var ms_$_hi = $x_1.h;
    return (("" + $p_Lfairweir_lab_Chart$__line__D__D__D__D__T__T(this, 46.0, $p_Lfairweir_lab_Chart$__y$1__Lfairweir_lab_Chart$Axes__J__D(this, axes, ms_$_lo, ms_$_hi), (width - 10.0), $p_Lfairweir_lab_Chart$__y$1__Lfairweir_lab_Chart$Axes__J__D(this, axes, ms_$_lo, ms_$_hi), "grid")) + $p_Lfairweir_lab_Chart$__text__D__D__T__T__T(this, 38.0, ($p_Lfairweir_lab_Chart$__y$1__Lfairweir_lab_Chart$Axes__J__D(this, axes, ms_$_lo, ms_$_hi) + 4.0), ($p_Lfairweir_lab_Chart$__trim__D__T(this, (((4.294967296E9 * ms_$_hi) + (ms_$_lo >>> 0.0)) / 1000.0)) + " s"), "tick end"));
  })));
  var answered = result.eX.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$5$2) => _$5$2.eW)), false).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$2) => {
    var $x_5 = p$2;
    var $x_4 = $p_Lfairweir_lab_Chart$__n__D__T(this, $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D(this, scenario, plot, $x_5.fj, $x_5.fk));
    var $x_3 = p$2;
    return (((("<circle class=\"answered\" cx=\"" + $x_4) + "\" cy=\"") + $p_Lfairweir_lab_Chart$__n__D__T(this, $p_Lfairweir_lab_Chart$__y$1__Lfairweir_lab_Chart$Axes__J__D(this, axes, $x_3.ga, $x_3.gb))) + "\" r=\"4\"/>");
  })));
  var failed = result.eX.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$6$2) => _$6$2.eW)), true).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((p$2$1) => {
    var $x_6 = p$2$1;
    var cx = $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D(this, scenario, plot, $x_6.fj, $x_6.fk);
    return (((((((((((((((("<path class=\"failed\" d=\"M" + $p_Lfairweir_lab_Chart$__n__D__T(this, (cx - 3.5))) + " ") + $p_Lfairweir_lab_Chart$__n__D__T(this, 9.5)) + "L") + $p_Lfairweir_lab_Chart$__n__D__T(this, (cx + 3.5))) + " ") + $p_Lfairweir_lab_Chart$__n__D__T(this, 16.5)) + "M") + $p_Lfairweir_lab_Chart$__n__D__T(this, (cx + 3.5))) + " ") + $p_Lfairweir_lab_Chart$__n__D__T(this, 9.5)) + "L") + $p_Lfairweir_lab_Chart$__n__D__T(this, (cx - 3.5))) + " ") + $p_Lfairweir_lab_Chart$__n__D__T(this, 16.5)) + "\"/>");
  })));
  var x$1_$_lo = scenario.bO;
  var x$1_$_hi = scenario.bP;
  var barWidth = ((5000.0 * plot) / ((4.294967296E9 * x$1_$_hi) + (x$1_$_lo >>> 0.0)));
  var bars = result.fJ.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((s$2) => {
    var $x_7 = s$2;
    var x$2_$_lo = $x_7.fn;
    var x$2_$_hi = $x_7.fo;
    var x$3_$_lo = axes.g6;
    var x$3_$_hi = axes.g7;
    var chat = ((46.0 * ((4.294967296E9 * x$2_$_hi) + (x$2_$_lo >>> 0.0))) / ((4.294967296E9 * x$3_$_hi) + (x$3_$_lo >>> 0.0)));
    var $x_8 = s$2;
    var x$4_$_lo = $x_8.fl;
    var x$4_$_hi = $x_8.fm;
    var x$5_$_lo = axes.g6;
    var x$5_$_hi = axes.g7;
    var batch = ((46.0 * ((4.294967296E9 * x$4_$_hi) + (x$4_$_lo >>> 0.0))) / ((4.294967296E9 * x$5_$_hi) + (x$5_$_lo >>> 0.0)));
    var $x_11 = s$2;
    var $x_10 = $p_Lfairweir_lab_Chart$__bar__D__D__D__D__T__T(this, $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D(this, scenario, plot, $x_11.gc, $x_11.gd), (204.0 - chat), barWidth, chat, "chat");
    var $x_9 = s$2;
    return (("" + $x_10) + $p_Lfairweir_lab_Chart$__bar__D__D__D__D__T__T(this, $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D(this, scenario, plot, $x_9.gc, $x_9.gd), ((204.0 - chat) - batch), barWidth, batch, "batch"));
  })));
  var this$22 = $f_sr_IntegralProxy__to__O__sci_NumericRange$Inclusive(new $c_sr_RichLong(0, 0), $bL(scenario.bO, scenario.bP));
  var this$23 = this$22.oM(this$22.cy, this$22.f6, $bL(60000, 0));
  var b = $m_sci_IndexedSeq$().X();
  var it = this$23.d();
  while (it.n()) {
    var x0 = it.f();
    var $x_12 = $uJ(x0);
    var ms$2_$_lo = $x_12.l;
    var ms$2_$_hi = $x_12.h;
    if (((ms$2_$_lo | ms$2_$_hi) === 0)) {
      var anchor = "start";
    } else {
      var x$6_$_lo = scenario.bO;
      var x$6_$_hi = scenario.bP;
      if ((((ms$2_$_lo ^ x$6_$_lo) | (ms$2_$_hi ^ x$6_$_hi)) === 0)) {
        var anchor = "end";
      } else {
        var anchor = "mid";
      }
    }
    var $x_14 = $p_Lfairweir_lab_Chart$__x$1__Lfairweir_sim_Scenario__D__J__D(this, scenario, plot, ms$2_$_lo, ms$2_$_hi);
    var sign = (ms$2_$_hi >> 31);
    var xlo = (ms$2_$_lo ^ sign);
    var rlo = ((xlo - sign) | 0);
    var rhi = (((ms$2_$_hi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
    var quotHi = (((rhi >>> 0) / 60000) | 0);
    var k = ((rhi - Math.imul(60000, quotHi)) | 0);
    var quotLo = ((1.6666666666666674E-5 * ((4.294967296E9 * k) + (rlo >>> 0.0))) | 0.0);
    if ((ms$2_$_hi < 0)) {
      var lo = ((-quotLo) | 0);
      var hi = ((((-quotHi) | 0) - ((lo !== 0) | 0)) | 0);
      var $x_13_$_lo = lo;
      var $x_13_$_hi = hi;
    } else {
      var $x_13_$_lo = quotLo;
      var $x_13_$_hi = quotHi;
    }
    b.aa($p_Lfairweir_lab_Chart$__text__D__D__T__T__T(this, $x_14, 224.0, ($s_RTLong__toString__I__I__T($x_13_$_lo, $x_13_$_hi) + " min"), ("tick " + anchor)));
  }
  var time = b.aS();
  var captions = (("" + $p_Lfairweir_lab_Chart$__text__D__D__T__T__T(this, 46.0, 149.0, "tokens served, by tenant", "tick start")) + $p_Lfairweir_lab_Chart$__line__D__D__D__D__T__T(this, 46.0, 204.0, (width - 10.0), 204.0, "grid"));
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(waitGrid.hZ(bars).hZ(answered).hZ(failed).hZ(time).ft(captions), (((((((((("<svg viewBox=\"0 0 " + $p_Lfairweir_lab_Chart$__n__D__T(this, width)) + " ") + $p_Lfairweir_lab_Chart$__n__D__T(this, 232.0)) + "\" width=\"") + $p_Lfairweir_lab_Chart$__n__D__T(this, width)) + "\" height=\"") + $p_Lfairweir_lab_Chart$__n__D__T(this, 232.0)) + "\" ") + ("role=\"img\" aria-label=\"" + $p_Lfairweir_lab_Chart$__describe__Lfairweir_sim_Result__T(this, result))) + "\">"), "", "</svg>");
});
var $d_Lfairweir_lab_Chart$ = new $TypeData().i($c_Lfairweir_lab_Chart$, "fairweir.lab.Chart$", ({
  cK: 1
}));
var $n_Lfairweir_lab_Chart$;
function $m_Lfairweir_lab_Chart$() {
  if ((!$n_Lfairweir_lab_Chart$)) {
    $n_Lfairweir_lab_Chart$ = new $c_Lfairweir_lab_Chart$();
  }
  return $n_Lfairweir_lab_Chart$;
}
function $s_Lfairweir_lab_Lab__main__AT__V(args) {
  $m_Lfairweir_lab_Lab$().pD(args);
}
function $p_Lfairweir_lab_Lab$__change__Lfairweir_sim_Scenario__V($thiz, next) {
  $thiz.ee = next;
  $p_Lfairweir_lab_Lab$__showControls__V($thiz);
  $p_Lfairweir_lab_Lab$__scheduleRender__V($thiz);
}
function $p_Lfairweir_lab_Lab$__scheduleRender__V($thiz) {
  var this$1 = $thiz.jo;
  if ((!this$1.g())) {
    var x0 = this$1.a4();
    var handle = (x0 | 0);
    window.cancelAnimationFrame(handle);
  }
  $thiz.jo = new $c_s_Some((window.requestAnimationFrame(((_$3$3) => {
    $p_Lfairweir_lab_Lab$__render__V($thiz);
  })) | 0));
}
function $p_Lfairweir_lab_Lab$__buildControls__V($thiz) {
  $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, "presets").innerHTML = $f_sc_IterableOnceOps__mkString__T__T__T__T($f_sc_StrictOptimizedIterableOps__zipWithIndex__O($m_Lfairweir_lab_Preset$().ij).aY(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    var p = x$1$2.J();
    return (((("<button type=\"button\" data-preset=\"" + (x$1$2.D() | 0)) + "\">") + p.ha) + "</button>");
  }))), "", "", "");
  $f_sc_StrictOptimizedIterableOps__zipWithIndex__O($m_Lfairweir_lab_Preset$().ij).aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$3) => {
    var preset = x$1$3.J();
    var i$1 = (x$1$3.D() | 0);
    var \u03b41$ = document.querySelector((("[data-preset='" + i$1) + "']"));
    \u03b41$.addEventListener("click", ((_$4$2) => {
      $p_Lfairweir_lab_Lab$__share__Lfairweir_sim_Scenario__V($thiz, preset.gD);
    }));
  })));
  $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, "knobs").innerHTML = $f_sc_IterableOnceOps__mkString__T__T__T__T($m_Lfairweir_lab_Knob$().gC.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$2) => (((((((((("<div class=\"knob\"><label for=\"" + k$2.cn) + "\">") + k$2.gA) + "</label><output id=\"") + k$2.cn) + "-value\" for=\"") + k$2.cn) + "\"></output>") + ((((((("<input type=\"range\" id=\"" + k$2.cn) + "\" min=\"") + k$2.fG) + "\" max=\"") + k$2.fF) + "\" step=\"") + k$2.gB)) + "\"></div>")))), "", "", "");
  $m_Lfairweir_lab_Knob$().gC.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3) => {
    var slider = $p_Lfairweir_lab_Lab$__input__T__Lorg_scalajs_dom_HTMLInputElement($thiz, k$3.cn);
    slider.addEventListener("input", ((k$1) => ((_$5$2) => {
      $p_Lfairweir_lab_Lab$__change__Lfairweir_sim_Scenario__V($thiz, k$1.fH.ah($thiz.ee, ($m_sc_StringOps$(), $m_jl_Integer$().kG(slider.value, 10, 214748364))));
    }))(k$3));
    slider.addEventListener("change", ((_$6$2) => {
      $p_Lfairweir_lab_Lab$__share__Lfairweir_sim_Scenario__V($thiz, $thiz.ee);
    }));
  })));
}
function $p_Lfairweir_lab_Lab$__share__Lfairweir_sim_Scenario__V($thiz, next) {
  window.history.replaceState(null, "", $m_Lfairweir_lab_Knob$().qy(next));
  $p_Lfairweir_lab_Lab$__change__Lfairweir_sim_Scenario__V($thiz, next);
}
function $p_Lfairweir_lab_Lab$__showControls__V($thiz) {
  $m_Lfairweir_lab_Knob$().gC.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$3) => {
    var value = (k$3.fE.l($thiz.ee) | 0);
    $p_Lfairweir_lab_Lab$__input__T__Lorg_scalajs_dom_HTMLInputElement($thiz, k$3.cn).value = ("" + value);
    $p_Lfairweir_lab_Lab$__input__T__Lorg_scalajs_dom_HTMLInputElement($thiz, k$3.cn).setAttribute("aria-valuetext", k$3.fI.l(value));
    $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, (k$3.cn + "-value")).textContent = k$3.fI.l(value);
  })));
  $f_sc_StrictOptimizedIterableOps__zipWithIndex__O($m_Lfairweir_lab_Preset$().ij).aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$3) => {
    var preset = x$1$3.J();
    var i = (x$1$3.D() | 0);
    var $x_1 = document.querySelector((("[data-preset='" + i) + "']"));
    var x = preset.gD;
    var x$2 = $thiz.ee;
    $x_1.setAttribute("aria-pressed", ("" + ((x === null) ? (x$2 === null) : x.m(x$2))));
  })));
}
function $p_Lfairweir_lab_Lab$__render__V($thiz) {
  var results = $m_Lfairweir_sim_Simulation$().oH($thiz.ee);
  var axes = $m_Lfairweir_lab_Chart$().oD(results);
  $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, "verdict").textContent = $m_Lfairweir_lab_Verdict$().pS(results);
  var rows = $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, "results");
  var x = (rows.clientWidth | 0);
  var width = Math.max(x, 280.0);
  rows.innerHTML = $f_sc_IterableOnceOps__mkString__T__T__T__T(results.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$7$2) => $p_Lfairweir_lab_Lab$__row__Lfairweir_sim_Result__Lfairweir_lab_Chart$Axes__D__T($thiz, _$7$2, axes, width)))), "", "", "");
}
function $p_Lfairweir_lab_Lab$__row__Lfairweir_sim_Result__Lfairweir_lab_Chart$Axes__D__T($thiz, r, axes, width) {
  var total = ((r.aH.df + r.aH.c5) | 0);
  if ((r.aH.df === 0)) {
    var wait = "none";
  } else {
    var $x_2 = $m_Lfairweir_lab_Verdict$();
    var $x_1 = r.aH;
    var wait = $x_2.kU($x_1.eI, $x_1.eJ);
  }
  var x = r.ef;
  var x$2 = $s_Lfairweir_sim_Strategy$__Fair__Lfairweir_sim_Strategy();
  return (((((((((("<section" + (((x === null) ? (x$2 === null) : (x === x$2)) ? " class=\"own\"" : "")) + "><h2>") + r.ef.gJ) + "</h2><dl>") + $p_Lfairweir_lab_Lab$__fact__T__T__T($thiz, "chat answered", ((r.aH.df + " of ") + total))) + $p_Lfairweir_lab_Lab$__fact__T__T__T($thiz, "95% of those waited under", wait)) + $p_Lfairweir_lab_Lab$__fact__T__T__T($thiz, "batch answered", ("" + r.gE.df))) + $p_Lfairweir_lab_Lab$__fact__T__T__T($thiz, "refusals (429)", ("" + r.gF))) + ("</dl>" + $m_Lfairweir_lab_Chart$().qw(r, $thiz.ee, axes, width))) + "</section>");
}
function $p_Lfairweir_lab_Lab$__fact__T__T__T($thiz, name, value) {
  return (((("<div><dt>" + name) + "</dt><dd>") + value) + "</dd></div>");
}
function $p_Lfairweir_lab_Lab$__byId__T__Lorg_scalajs_dom_HTMLElement($thiz, id) {
  return document.getElementById(id);
}
function $p_Lfairweir_lab_Lab$__input__T__Lorg_scalajs_dom_HTMLInputElement($thiz, id) {
  return document.getElementById(id);
}
/** @constructor */
function $c_Lfairweir_lab_Lab$() {
  this.ee = null;
  this.jo = null;
  $n_Lfairweir_lab_Lab$ = this;
  this.ee = new $c_Lfairweir_sim_Scenario(120000, 10.0, 24, 2000, 12, 2000, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0);
  this.jo = $m_s_None$();
}
$p = $c_Lfairweir_lab_Lab$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Lab$;
/** @constructor */
function $h_Lfairweir_lab_Lab$() {
}
$h_Lfairweir_lab_Lab$.prototype = $p;
$p.pD = (function(args) {
  this.ee = $m_Lfairweir_lab_Knob$().mW(window.location.hash);
  $p_Lfairweir_lab_Lab$__buildControls__V(this);
  $p_Lfairweir_lab_Lab$__showControls__V(this);
  $p_Lfairweir_lab_Lab$__render__V(this);
  window.addEventListener("resize", ((_$1$2) => {
    $p_Lfairweir_lab_Lab$__scheduleRender__V(this);
  }));
  window.addEventListener("hashchange", ((_$2$2) => {
    $p_Lfairweir_lab_Lab$__change__Lfairweir_sim_Scenario__V(this, $m_Lfairweir_lab_Knob$().mW(window.location.hash));
  }));
});
var $d_Lfairweir_lab_Lab$ = new $TypeData().i($c_Lfairweir_lab_Lab$, "fairweir.lab.Lab$", ({
  cM: 1
}));
var $n_Lfairweir_lab_Lab$;
function $m_Lfairweir_lab_Lab$() {
  if ((!$n_Lfairweir_lab_Lab$)) {
    $n_Lfairweir_lab_Lab$ = new $c_Lfairweir_lab_Lab$();
  }
  return $n_Lfairweir_lab_Lab$;
}
function $p_Lfairweir_lab_Verdict$__failedOf__I__I__T($thiz, failed, total) {
  return ((failed === 0) ? (("all " + total) + " chat requests were answered") : (((("only " + failed) + " of ") + total) + " chat requests failed"));
}
function $p_Lfairweir_lab_Verdict$__queueOutcome__Lfairweir_sim_Result__T($thiz, queue) {
  var $x_1 = queue.aH;
  var wait = ("made them wait up to about " + $thiz.kU($x_1.eI, $x_1.eJ));
  return ((queue.aH.c5 === 0) ? ("answered them all, but " + wait) : ((("failed " + queue.aH.c5) + " and ") + wait));
}
function $p_Lfairweir_lab_Verdict$__fairOutcome__Lfairweir_sim_Result__I__T($thiz, fair, total) {
  var $x_2 = ((fair.aH.c5 === 0) ? (("all " + total) + " were answered") : (fair.aH.df + " were answered"));
  var $x_1 = fair.aH;
  return (($x_2 + ", 95% of them within ") + $thiz.kU($x_1.eI, $x_1.eJ));
}
/** @constructor */
function $c_Lfairweir_lab_Verdict$() {
}
$p = $c_Lfairweir_lab_Verdict$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Verdict$;
/** @constructor */
function $h_Lfairweir_lab_Verdict$() {
}
$h_Lfairweir_lab_Verdict$.prototype = $p;
$p.pS = (function(results) {
  var by = $m_sci_Map$().jd(results.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((r$2) => $ct_T2__O__O__(new $c_T2(), r$2.ef, r$2)))));
  var direct = by.l($s_Lfairweir_sim_Strategy$__Direct__Lfairweir_sim_Strategy());
  var queue = by.l($s_Lfairweir_sim_Strategy$__SharedQueue__Lfairweir_sim_Strategy());
  var fair = by.l($s_Lfairweir_sim_Strategy$__Fair__Lfairweir_sim_Strategy());
  var total = ((direct.aH.df + direct.aH.c5) | 0);
  if ((total === 0)) {
    return "No chat requests arrived in this run.";
  } else if ((fair.aH.c5 > ((total / 10) | 0))) {
    return (((("The chat product alone wants more than its share. Even with fairweir, " + fair.aH.c5) + " of ") + total) + " chat requests failed. Sharing cannot replace quota: raise it or the chat weight.");
  } else {
    if ((direct.aH.c5 === 0)) {
      var $x_2 = queue.aH;
      var x_$_lo = $x_2.eI;
      var x_$_hi = $x_2.eJ;
      var $x_1 = ((x_$_hi === 0) ? ((x_$_lo >>> 0) < 1000) : (x_$_hi < 0));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return "There is enough quota for everyone here, so you do not need fairweir for this traffic.";
    } else {
      return ((direct.aH.c5 <= ((total / 10) | 0)) ? (("Going direct works here: " + $p_Lfairweir_lab_Verdict$__failedOf__I__I__T(this, direct.aH.c5, total)) + ". Small requests slip through the gaps that large batch requests leave.") : (((((("Straight to the provider, " + direct.aH.c5) + " of ") + total) + " chat requests failed. One shared ") + ((("queue " + $p_Lfairweir_lab_Verdict$__queueOutcome__Lfairweir_sim_Result__T(this, queue)) + ". With fairweir, ") + $p_Lfairweir_lab_Verdict$__fairOutcome__Lfairweir_sim_Result__I__T(this, fair, total))) + "."));
    }
  }
});
$p.kU = (function(ms_$_lo, ms_$_hi) {
  return (((ms_$_hi === 0) ? ((ms_$_lo >>> 0) < 100) : (ms_$_hi < 0)) ? "0.1 s" : (($m_jl_Math$().kR((((4.294967296E9 * ms_$_hi) + (ms_$_lo >>> 0.0)) / 100.0)) / 10.0) + " s"));
});
var $d_Lfairweir_lab_Verdict$ = new $TypeData().i($c_Lfairweir_lab_Verdict$, "fairweir.lab.Verdict$", ({
  cO: 1
}));
var $n_Lfairweir_lab_Verdict$;
function $m_Lfairweir_lab_Verdict$() {
  if ((!$n_Lfairweir_lab_Verdict$)) {
    $n_Lfairweir_lab_Verdict$ = new $c_Lfairweir_lab_Verdict$();
  }
  return $n_Lfairweir_lab_Verdict$;
}
/** @constructor */
function $c_Lfairweir_sim_Rng(seed_$_lo, seed_$_hi) {
  this.hT = 0;
  this.hU = 0;
  this.hT = seed_$_lo;
  this.hU = seed_$_hi;
}
$p = $c_Lfairweir_sim_Rng.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Rng;
/** @constructor */
function $h_Lfairweir_sim_Rng() {
}
$h_Lfairweir_sim_Rng.prototype = $p;
$p.pQ = (function() {
  var x_$_lo = this.hT;
  var x_$_hi = this.hU;
  var lo = ((2135587861 + x_$_lo) | 0);
  var hi = ((((x_$_hi - 1640531527) | 0) + (((lo >>> 0) < 2135587861) | 0)) | 0);
  this.hT = lo;
  this.hU = hi;
  var x$2_$_lo = this.hT;
  var x$2_$_hi = this.hU;
  var x$1_$_lo = this.hT;
  var x$1_$_hi = this.hU;
  var lo$1 = (((x$1_$_lo >>> 30) | 0) | (x$1_$_hi << 2));
  var hi$1 = ((x$1_$_hi >>> 30) | 0);
  var lo$2 = (x$2_$_lo ^ lo$1);
  var hi$2 = (x$2_$_hi ^ hi$1);
  var b0 = (65535 & lo$2);
  var b1 = ((lo$2 >>> 16) | 0);
  var a0b0 = Math.imul(58809, b0);
  var a1b0 = Math.imul(7396, b0);
  var a0b1 = Math.imul(58809, b1);
  var lo$3 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi$3 = ((((((((Math.imul(484763065, hi$2) + Math.imul((-1084733587), lo$2)) | 0) + Math.imul(7396, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
  var lo$4 = (((lo$3 >>> 27) | 0) | (hi$3 << 5));
  var hi$4 = ((hi$3 >>> 27) | 0);
  var lo$5 = (lo$3 ^ lo$4);
  var hi$5 = (hi$3 ^ hi$4);
  var b0$1 = (65535 & lo$5);
  var b1$1 = ((lo$5 >>> 16) | 0);
  var a0b0$1 = Math.imul(4587, b0$1);
  var a1b0$1 = Math.imul(4913, b0$1);
  var a0b1$1 = Math.imul(4587, b1$1);
  var lo$6 = ((a0b0$1 + (((a1b0$1 + a0b1$1) | 0) << 16)) | 0);
  var c1part$1 = ((((a0b0$1 >>> 16) | 0) + a0b1$1) | 0);
  var hi$6 = ((((((((Math.imul(321982955, hi$5) + Math.imul((-1798288965), lo$5)) | 0) + Math.imul(4913, b1$1)) | 0) + ((c1part$1 >>> 16) | 0)) | 0) + (((((65535 & c1part$1) + a1b0$1) | 0) >>> 16) | 0)) | 0);
  var lo$7 = (((lo$6 >>> 31) | 0) | (hi$6 << 1));
  var hi$7 = ((hi$6 >>> 31) | 0);
  var lo$8 = (lo$6 ^ lo$7);
  var hi$8 = (hi$6 ^ hi$7);
  return $bL(lo$8, hi$8);
});
$p.nt = (function() {
  var $x_1 = this.pQ();
  var x_$_lo = $x_1.l;
  var x_$_hi = $x_1.h;
  var lo = (((x_$_lo >>> 11) | 0) | (x_$_hi << 21));
  return (1.1102230246251565E-16 * ((4.294967296E9 * ((x_$_hi >>> 11) | 0)) + (lo >>> 0.0)));
});
$p.mt = (function(low, high) {
  return (low + ((high - low) * this.nt()));
});
$p.mP = (function(mean) {
  var x = (1.0 - this.nt());
  return ((-mean) * (+Math.log(x)));
});
var $d_Lfairweir_sim_Rng = new $TypeData().i($c_Lfairweir_sim_Rng, "fairweir.sim.Rng", ({
  cP: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$() {
  this.o6 = 0;
  this.o7 = 0;
  this.nH = 0;
  this.nG = 0.0;
  this.nF = null;
  this.nE = null;
  this.o6 = 5000;
  this.o7 = 0;
  this.nH = 3;
  this.nG = 0.1;
  this.nF = "chat";
  this.nE = "batch";
}
$p = $c_Lfairweir_sim_Simulation$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$;
/** @constructor */
function $h_Lfairweir_sim_Simulation$() {
}
$h_Lfairweir_sim_Simulation$.prototype = $p;
$p.oH = (function(scenario) {
  var this$1 = $m_s_Predef$().qF($m_Lfairweir_sim_Strategy$().qE());
  return $m_sci_Vector$().dA(this$1).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => this.qc(scenario, _$1$2))));
});
$p.qc = (function(scenario, strategy) {
  return new $c_Lfairweir_sim_Simulation$Run(scenario, strategy).qa();
});
$p.n5 = (function(sorted, q) {
  if (sorted.g()) {
    return $bL(0, 0);
  } else {
    var x$1 = ((sorted.k() - 1) | 0);
    var y = (($doubleToInt(Math.ceil((q * sorted.k()))) - 1) | 0);
    var y$1 = ((y < 0) ? 0 : y);
    return $uJ(sorted.s(((x$1 < y$1) ? x$1 : y$1)));
  }
});
var $d_Lfairweir_sim_Simulation$ = new $TypeData().i($c_Lfairweir_sim_Simulation$, "fairweir.sim.Simulation$", ({
  cQ: 1
}));
var $n_Lfairweir_sim_Simulation$;
function $m_Lfairweir_sim_Simulation$() {
  if ((!$n_Lfairweir_sim_Simulation$)) {
    $n_Lfairweir_sim_Simulation$ = new $c_Lfairweir_sim_Simulation$();
  }
  return $n_Lfairweir_sim_Simulation$;
}
function $p_Lfairweir_sim_Simulation$Run__lane__T__T($thiz, tenant) {
  var x = $thiz.hf;
  var x$2 = $s_Lfairweir_sim_Strategy$__SharedQueue__Lfairweir_sim_Strategy();
  if (((x === null) ? (x$2 === null) : (x === x$2))) {
    return "everyone";
  } else {
    return tenant;
  }
}
function $p_Lfairweir_sim_Simulation$Run__handle__J__Lfairweir_sim_Simulation$Event__V($thiz, now_$_lo, now_$_hi, event) {
  if ((event instanceof $c_Lfairweir_sim_Simulation$Event$Arrive)) {
    var x60 = event.hc;
    var x = $thiz.hf;
    var x$2 = $s_Lfairweir_sim_Strategy$__Direct__Lfairweir_sim_Strategy();
    if (((x === null) ? (x$2 === null) : (x === x$2))) {
      $p_Lfairweir_sim_Simulation$Run__callDirectly__J__Lfairweir_sim_Simulation$Request__I__V($thiz, now_$_lo, now_$_hi, x60, 1);
      return (void 0);
    }
    $p_scm_HashMap__put0__O__O__Z__s_Some($thiz.ip, $bL(x60.fp, x60.fq), x60, false);
    var $x_1 = $thiz.he.l(x60.cp).p6(x60.eG, x60.eH, $m_s_None$());
    var cost_$_lo = $x_1.l;
    var cost_$_hi = $x_1.h;
    var id_$_lo = x60.fp;
    var id_$_hi = x60.fq;
    var tenant = $p_Lfairweir_sim_Simulation$Run__lane__T__T($thiz, x60.cp);
    var $x_2 = $thiz.ch;
    var x$1_$_lo = $x_2.cL;
    var x$1_$_hi = $x_2.cM;
    var lo = ((now_$_lo + x$1_$_lo) | 0);
    var hi = ((((now_$_hi + x$1_$_hi) | 0) + (((lo >>> 0) < (now_$_lo >>> 0)) | 0)) | 0);
    var ticket = new $c_Lfairweir_core_Ticket(id_$_lo, id_$_hi, tenant, cost_$_lo, cost_$_hi, now_$_lo, now_$_hi, lo, hi);
    var this$5 = $thiz.dG.pT(ticket);
    if ((this$5 instanceof $c_s_util_Right)) {
      var b = this$5.hO;
      $thiz.dG = b;
    }
    $p_Lfairweir_sim_Simulation$Run__dispatch__J__V($thiz, now_$_lo, now_$_hi);
    return (void 0);
  }
  if ((event instanceof $c_Lfairweir_sim_Simulation$Event$Call)) {
    $p_Lfairweir_sim_Simulation$Run__callDirectly__J__Lfairweir_sim_Simulation$Request__I__V($thiz, now_$_lo, now_$_hi, event.gH, event.gG);
    return (void 0);
  }
  if ((event instanceof $c_Lfairweir_sim_Simulation$Event$Finish)) {
    var x50 = event.hd;
    var x$3 = $thiz.hf;
    var x$4 = $s_Lfairweir_sim_Strategy$__Direct__Lfairweir_sim_Strategy();
    if ((!((x$3 === null) ? (x$4 === null) : (x$3 === x$4)))) {
      var model = $thiz.he.l(x50.cp);
      $thiz.he = $thiz.he.d8(x50.cp, model.pR(x50.eG, x50.eH, new $c_Lfairweir_core_Usage(x50.eG, x50.eH, x50.fr, x50.fs)));
      var $x_5 = $thiz.dG;
      var $x_4_$_lo = x50.fp;
      var $x_4_$_hi = x50.fq;
      var $x_3 = x50.ih();
      $thiz.dG = $x_5.qk($x_4_$_lo, $x_4_$_hi, $x_3.l, $x_3.h, now_$_lo, now_$_hi);
      $p_Lfairweir_sim_Simulation$Run__dispatch__J__V($thiz, now_$_lo, now_$_hi);
    }
    if ((x50.cp === "batch")) {
      $p_Lfairweir_sim_Simulation$Run__startBatch__J__V($thiz, now_$_lo, now_$_hi);
      return (void 0);
    } else {
      return (void 0);
    }
  }
  var x$5 = $s_Lfairweir_sim_Simulation$Event$__Wake__Lfairweir_sim_Simulation$Event();
  if (((x$5 === null) ? (event === null) : x$5.m(event))) {
    var x$6_$_lo = $thiz.hV;
    var x$6_$_hi = $thiz.hW;
    if ((((now_$_lo ^ x$6_$_lo) | (now_$_hi ^ x$6_$_hi)) === 0)) {
      $thiz.hV = (-1);
      $thiz.hW = 2147483647;
      $p_Lfairweir_sim_Simulation$Run__dispatch__J__V($thiz, now_$_lo, now_$_hi);
      return (void 0);
    }
    return (void 0);
  }
  throw new $c_s_MatchError(event);
}
function $p_Lfairweir_sim_Simulation$Run__callDirectly__J__Lfairweir_sim_Simulation$Request__I__V($thiz, now_$_lo, now_$_hi, request, attempt) {
  var x61 = $p_Lfairweir_sim_Simulation$Run__providerAccepts__J__Lfairweir_sim_Simulation$Request__s_Option($thiz, now_$_lo, now_$_hi, request);
  if (($m_s_None$() === x61)) {
    $p_Lfairweir_sim_Simulation$Run__accepted__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, request);
    return (void 0);
  }
  if ((x61 instanceof $c_s_Some)) {
    if ((attempt === 3)) {
      $p_Lfairweir_sim_Simulation$Run__failed__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, request);
      return (void 0);
    }
    var $x_1 = $uJ(x61.cq);
    var retryAfter_$_lo = $x_1.l;
    var retryAfter_$_hi = $x_1.h;
    var $x_2 = $m_RTLong$().eb((((4.294967296E9 * retryAfter_$_hi) + (retryAfter_$_lo >>> 0.0)) * $thiz.l2.mt(1.0, 1.25)));
    var x$1_$_lo = $x_2.l;
    var x$1_$_hi = $x_2.h;
    var lo = ((now_$_lo + x$1_$_lo) | 0);
    var hi = ((((now_$_hi + x$1_$_hi) | 0) + (((lo >>> 0) < (now_$_lo >>> 0)) | 0)) | 0);
    $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V($thiz, lo, hi, new $c_Lfairweir_sim_Simulation$Event$Call(request, ((1 + attempt) | 0)));
    return (void 0);
  }
  throw new $c_s_MatchError(x61);
}
function $p_Lfairweir_sim_Simulation$Run__dispatch__J__V($thiz, now_$_lo, now_$_hi) {
  matchResult36: {
    var \u03b44$;
    var x66 = $thiz.dG.pZ(now_$_lo, now_$_hi);
    if ((x66 !== null)) {
      x66.J();
      x66.D();
      var \u03b44$ = x66;
      break matchResult36;
    }
    throw new $c_s_MatchError(x66);
  }
  var next$2 = \u03b44$.J();
  var poll$2 = \u03b44$.D();
  $thiz.dG = next$2;
  poll$2.h8.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((t$3) => {
    var $x_2 = $thiz.ip;
    var $x_1 = t$3;
    $p_Lfairweir_sim_Simulation$Run__failed__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, $x_2.l($bL($x_1.du, $x_1.dv)));
  })));
  poll$2.h7.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((ticket$3) => {
    var $x_4 = $thiz.ip;
    var $x_3 = ticket$3;
    var request = $x_4.l($bL($x_3.du, $x_3.dv));
    matchResult37: {
      var x69 = $p_Lfairweir_sim_Simulation$Run__providerAccepts__J__Lfairweir_sim_Simulation$Request__s_Option($thiz, now_$_lo, now_$_hi, request);
      if (($m_s_None$() === x69)) {
        $p_Lfairweir_sim_Simulation$Run__accepted__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, request);
        break matchResult37;
      }
      if ((x69 instanceof $c_s_Some)) {
        var $x_5 = $uJ(x69.cq);
        var retryAfter_$_lo = $x_5.l;
        var retryAfter_$_hi = $x_5.h;
        var $x_8 = $thiz.dG;
        var $x_7 = ticket$3;
        var $x_6 = $x_8.q6($x_7.du, $x_7.dv, now_$_lo, now_$_hi);
        var lo = ((now_$_lo + retryAfter_$_lo) | 0);
        var hi = ((((now_$_hi + retryAfter_$_hi) | 0) + (((lo >>> 0) < (now_$_lo >>> 0)) | 0)) | 0);
        $thiz.dG = $x_6.pY(lo, hi);
        break matchResult37;
      }
      throw new $c_s_MatchError(x69);
    }
  })));
  var $x_9 = $thiz.dG;
  var x$1_$_lo = $x_9.ci;
  var x$1_$_hi = $x_9.cj;
  var cond = ((x$1_$_hi === now_$_hi) ? ((x$1_$_lo >>> 0) > (now_$_lo >>> 0)) : (x$1_$_hi > now_$_hi));
  if (cond) {
    var $x_10 = $thiz.dG;
    var retryAt = new $c_s_Some($bL($x_10.ci, $x_10.cj));
  } else {
    var retryAt = $m_s_None$();
  }
  var this$8 = $f_sc_IterableOnceOps__minOption__s_math_Ordering__s_Option($m_s_Option$().pU(poll$2.h9).gk(retryAt), $m_s_math_Ordering$Long$());
  if (this$8.g()) {
    var $x_11 = true;
  } else {
    var x0 = this$8.a4();
    var $x_12 = $uJ(x0);
    var _$3$2_$_lo = $x_12.l;
    var _$3$2_$_hi = $x_12.h;
    var x$2_$_lo = $thiz.hV;
    var x$2_$_hi = $thiz.hW;
    var $x_11 = ((_$3$2_$_hi === x$2_$_hi) ? ((_$3$2_$_lo >>> 0) < (x$2_$_lo >>> 0)) : (_$3$2_$_hi < x$2_$_hi));
  }
  if ($x_11) {
    var this$10 = this$8;
  } else {
    var this$10 = $m_s_None$();
  }
  if ((!this$10.g())) {
    var x0$1 = this$10.a4();
    var $x_13 = $uJ(x0$1);
    var time_$_lo = $x_13.l;
    var time_$_hi = $x_13.h;
    $thiz.hV = time_$_lo;
    $thiz.hW = time_$_hi;
    $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V($thiz, time_$_lo, time_$_hi, $s_Lfairweir_sim_Simulation$Event$__Wake__Lfairweir_sim_Simulation$Event());
  }
}
function $p_Lfairweir_sim_Simulation$Run__providerAccepts__J__Lfairweir_sim_Simulation$Request__s_Option($thiz, now_$_lo, now_$_hi, request) {
  $thiz.gI = $thiz.gI.km(now_$_lo, now_$_hi);
  var $x_3 = $thiz.gI;
  var $x_2 = request.ih();
  var x_$_lo = $x_2.l;
  var x_$_hi = $x_2.h;
  var $x_1 = $x_3.kL(((4.294967296E9 * x_$_hi) + (x_$_lo >>> 0.0)));
  var wait_$_lo = $x_1.l;
  var wait_$_hi = $x_1.h;
  if (((wait_$_lo | wait_$_hi) === 0)) {
    var $x_5 = $thiz.gI;
    var $x_4 = request.ih();
    var x$1_$_lo = $x_4.l;
    var x$1_$_hi = $x_4.h;
    $thiz.gI = $x_5.jn(((4.294967296E9 * x$1_$_hi) + (x$1_$_lo >>> 0.0)));
    return $m_s_None$();
  } else {
    $thiz.io = ((1 + $thiz.io) | 0);
    return new $c_s_Some($bL(wait_$_lo, wait_$_hi));
  }
}
function $p_Lfairweir_sim_Simulation$Run__accepted__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, request) {
  var $x_1 = $thiz.im;
  var x_$_lo = request.eE;
  var x_$_hi = request.eF;
  var lo = ((now_$_lo - x_$_lo) | 0);
  var hi = ((((now_$_hi - x_$_hi) | 0) - (((lo >>> 0) > (now_$_lo >>> 0)) | 0)) | 0);
  $x_1.aa(new $c_Lfairweir_sim_Simulation$Outcome(request, lo, hi, true));
  var sign = (now_$_hi >> 31);
  var xlo = (now_$_lo ^ sign);
  var rlo = ((xlo - sign) | 0);
  var rhi = (((now_$_hi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
  var quotHi = (((rhi >>> 0) / 5000) | 0);
  var k = ((rhi - Math.imul(5000, quotHi)) | 0);
  var quotLo = ((2.000000000000001E-4 * ((4.294967296E9 * k) + (rlo >>> 0.0))) | 0.0);
  if ((now_$_hi < 0)) {
    var lo$1 = ((-quotLo) | 0);
    var hi$1 = ((((-quotHi) | 0) - ((lo$1 !== 0) | 0)) | 0);
    var x$2_$_lo = lo$1;
    var x$2_$_hi = hi$1;
  } else {
    var x$2_$_lo = quotLo;
    var x$2_$_hi = quotHi;
  }
  var b0 = (65535 & x$2_$_lo);
  var b1 = ((x$2_$_lo >>> 16) | 0);
  var a0b0 = Math.imul(5000, b0);
  var a0b1 = Math.imul(5000, b1);
  var lo$2 = ((a0b0 + (a0b1 << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi$2 = ((Math.imul(5000, x$2_$_hi) + ((c1part >>> 16) | 0)) | 0);
  matchResult38: {
    var \u03b46$;
    var this$15 = $thiz.iq;
    matchResult4$1: {
      var $x_2;
      var x5 = this$15.cl($bL(lo$2, hi$2));
      if ((x5 instanceof $c_s_Some)) {
        var $x_2 = x5.cq;
        break matchResult4$1;
      }
      if (($m_s_None$() === x5)) {
        var $x_2 = new $c_T2$mcJJ$sp(0, 0, 0, 0);
        break matchResult4$1;
      }
      throw new $c_s_MatchError(x5);
    }
    var x72 = $x_2;
    if ((x72 !== null)) {
      x72.j2();
      x72.j3();
      var \u03b46$ = x72;
      break matchResult38;
    }
    throw new $c_s_MatchError(x72);
  }
  var $x_3 = \u03b46$.j2();
  var chat$2_$_lo = $x_3.l;
  var chat$2_$_hi = $x_3.h;
  var $x_4 = \u03b46$.j3();
  var batch$2_$_lo = $x_4.l;
  var batch$2_$_hi = $x_4.h;
  var this$20 = $thiz.iq;
  if ((request.cp === "chat")) {
    var $x_5 = request.ih();
    var x$4_$_lo = $x_5.l;
    var x$4_$_hi = $x_5.h;
    var lo$3 = ((chat$2_$_lo + x$4_$_lo) | 0);
    var hi$3 = ((((chat$2_$_hi + x$4_$_hi) | 0) + (((lo$3 >>> 0) < (chat$2_$_lo >>> 0)) | 0)) | 0);
    var value = $ct_T2__O__O__(new $c_T2(), $bL(lo$3, hi$3), $bL(batch$2_$_lo, batch$2_$_hi));
  } else {
    var $x_6 = request.ih();
    var x$5_$_lo = $x_6.l;
    var x$5_$_hi = $x_6.h;
    var lo$4 = ((batch$2_$_lo + x$5_$_lo) | 0);
    var hi$4 = ((((batch$2_$_hi + x$5_$_hi) | 0) + (((lo$4 >>> 0) < (batch$2_$_lo >>> 0)) | 0)) | 0);
    var value = $ct_T2__O__O__(new $c_T2(), $bL(chat$2_$_lo, chat$2_$_hi), $bL(lo$4, hi$4));
  }
  $f_scm_MapOps__update__O__O__V(this$20, $bL(lo$2, hi$2), value);
  var lo$5 = ((300 + now_$_lo) | 0);
  var hi$5 = ((now_$_hi + (((lo$5 >>> 0) < 300) | 0)) | 0);
  var x$6_$_lo = request.fr;
  var x$6_$_hi = request.fs;
  var b0$1 = (65535 & x$6_$_lo);
  var b1$1 = ((x$6_$_lo >>> 16) | 0);
  var a0b0$1 = Math.imul(12, b0$1);
  var a0b1$1 = Math.imul(12, b1$1);
  var lo$6 = ((a0b0$1 + (a0b1$1 << 16)) | 0);
  var c1part$1 = ((((a0b0$1 >>> 16) | 0) + a0b1$1) | 0);
  var hi$6 = ((Math.imul(12, x$6_$_hi) + ((c1part$1 >>> 16) | 0)) | 0);
  var lo$7 = ((lo$5 + lo$6) | 0);
  var hi$7 = ((((hi$5 + hi$6) | 0) + (((lo$7 >>> 0) < (lo$5 >>> 0)) | 0)) | 0);
  $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V($thiz, lo$7, hi$7, new $c_Lfairweir_sim_Simulation$Event$Finish(request));
}
function $p_Lfairweir_sim_Simulation$Run__failed__J__Lfairweir_sim_Simulation$Request__V($thiz, now_$_lo, now_$_hi, request) {
  var $x_1 = $thiz.im;
  var x_$_lo = request.eE;
  var x_$_hi = request.eF;
  var lo = ((now_$_lo - x_$_lo) | 0);
  var hi = ((((now_$_hi - x_$_hi) | 0) - (((lo >>> 0) > (now_$_lo >>> 0)) | 0)) | 0);
  $x_1.aa(new $c_Lfairweir_sim_Simulation$Outcome(request, lo, hi, false));
  if ((request.cp === "batch")) {
    var lo$1 = ((1 + now_$_lo) | 0);
    var hi$1 = ((now_$_hi + ((lo$1 === 0) | 0)) | 0);
    $p_Lfairweir_sim_Simulation$Run__startBatch__J__V($thiz, lo$1, hi$1);
  }
}
function $p_Lfairweir_sim_Simulation$Run__startBatch__J__V($thiz, now_$_lo, now_$_hi) {
  var $x_1 = $thiz.ch;
  var x_$_lo = $x_1.bO;
  var x_$_hi = $x_1.bP;
  if (((now_$_hi === x_$_hi) ? ((now_$_lo >>> 0) < (x_$_lo >>> 0)) : (now_$_hi < x_$_hi))) {
    $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V($thiz, now_$_lo, now_$_hi, new $c_Lfairweir_sim_Simulation$Event$Arrive($p_Lfairweir_sim_Simulation$Run__request__T__J__I__D__Lfairweir_sim_Simulation$Request($thiz, "batch", now_$_lo, now_$_hi, $thiz.ch.da, 0.8)));
  }
}
function $p_Lfairweir_sim_Simulation$Run__chatArrivals__sci_Vector($thiz) {
  if (($thiz.ch.cG <= 0)) {
    $m_sci_Vector$();
    return $m_sci_Vector0$();
  } else {
    var $x_1 = $thiz.ch;
    var x_$_lo = $x_1.cN;
    var x_$_hi = $x_1.cO;
    var lo = ((2 + x_$_lo) | 0);
    var hi = ((x_$_hi + (((lo >>> 0) < 2) | 0)) | 0);
    var gaps = new $c_Lfairweir_sim_Rng(lo, hi);
    var this$10 = new $c_sc_Iterator$$anon$9(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((time$3) => {
      var $x_2 = $m_RTLong$().eb((+time$3));
      return $p_Lfairweir_sim_Simulation$Run__request__T__J__I__D__Lfairweir_sim_Simulation$Request($thiz, "chat", $x_2.l, $x_2.h, $thiz.ch.dd, 0.6);
    })), new $c_sc_Iterator$$anon$11(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$5$3) => {
      var $x_3 = $thiz.ch;
      var x$1_$_lo = $x_3.bO;
      var x$1_$_hi = $x_3.bP;
      return ((+_$5$3) < ((4.294967296E9 * x$1_$_hi) + (x$1_$_lo >>> 0.0)));
    })), new $c_sc_Iterator$$anon$26(gaps.mP((60000.0 / $thiz.ch.cG)), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$4$3) => ((+_$4$3) + gaps.mP((60000.0 / $thiz.ch.cG))))))));
    return $m_sci_Vector$().dA(this$10);
  }
}
function $p_Lfairweir_sim_Simulation$Run__request__T__J__I__D__Lfairweir_sim_Simulation$Request($thiz, tenant, now_$_lo, now_$_hi, tokens, inputShare) {
  var x_$_lo = $thiz.iY;
  var x_$_hi = $thiz.iZ;
  var lo = ((1 + x_$_lo) | 0);
  var hi = ((x_$_hi + ((lo === 0) | 0)) | 0);
  $thiz.iY = lo;
  $thiz.iZ = hi;
  var total = (tokens * $thiz.l3.mt(0.6, 1.4));
  var $x_1 = $m_RTLong$().eb((total * inputShare));
  var y_$_lo = $x_1.l;
  var y_$_hi = $x_1.h;
  if (((y_$_hi === 0) ? (y_$_lo === 0) : (y_$_hi < 0))) {
    var input_$_lo = 1;
    var input_$_hi = 0;
  } else {
    var input_$_lo = y_$_lo;
    var input_$_hi = y_$_hi;
  }
  var id_$_lo = $thiz.iY;
  var id_$_hi = $thiz.iZ;
  var $x_2 = $m_RTLong$().eb(total);
  var x$1_$_lo = $x_2.l;
  var x$1_$_hi = $x_2.h;
  var lo$1 = ((x$1_$_lo - input_$_lo) | 0);
  var hi$1 = ((((x$1_$_hi - input_$_hi) | 0) - (((lo$1 >>> 0) > (x$1_$_lo >>> 0)) | 0)) | 0);
  if (((hi$1 === 0) ? (lo$1 === 0) : (hi$1 < 0))) {
    var $x_3_$_lo = 1;
    var $x_3_$_hi = 0;
  } else {
    var $x_3_$_lo = lo$1;
    var $x_3_$_hi = hi$1;
  }
  return new $c_Lfairweir_sim_Simulation$Request(id_$_lo, id_$_hi, tenant, now_$_lo, now_$_hi, input_$_lo, input_$_hi, $x_3_$_lo, $x_3_$_hi);
}
function $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V($thiz, time_$_lo, time_$_hi, event) {
  var x_$_lo = $thiz.j0;
  var x_$_hi = $thiz.j1;
  var lo = ((1 + x_$_lo) | 0);
  var hi = ((x_$_hi + ((lo === 0) | 0)) | 0);
  $thiz.j0 = lo;
  $thiz.j1 = hi;
  $thiz.il.mk($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [new $c_T3($bL(time_$_lo, time_$_hi), $bL($thiz.j0, $thiz.j1), event)]));
}
function $p_Lfairweir_sim_Simulation$Run__summarize__sci_Vector__Lfairweir_sim_Result($thiz, all) {
  var this$1 = $thiz.iq;
  var served = $m_sci_Vector$().dA(this$1).eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$6$2) => {
    var $x_4 = $uJ(_$6$2.J());
    var x_$_lo = $x_4.l;
    var x_$_hi = $x_4.h;
    var $x_5 = $thiz.ch;
    var x$1_$_lo = $x_5.bO;
    var x$1_$_hi = $x_5.bP;
    return ((x_$_hi === x$1_$_hi) ? ((x_$_lo >>> 0) < (x$1_$_lo >>> 0)) : (x_$_hi < x$1_$_hi));
  })), false).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    if ((x$1$2 !== null)) {
      var x77 = x$1$2.D();
      var $x_1 = $uJ(x$1$2.J());
      var start_$_lo = $x_1.l;
      var start_$_hi = $x_1.h;
      if ((x77 !== null)) {
        var $x_3 = x77.j2();
        var $x_2 = x77.j3();
        return new $c_Lfairweir_sim_ServedSlice(start_$_lo, start_$_hi, $x_3.l, $x_3.h, $x_2.l, $x_2.h);
      }
    }
    throw new $c_s_MatchError(x$1$2);
  })));
  var $x_7 = $thiz.ch.co;
  var $x_6 = $thiz.ch;
  var x$2_$_lo = $x_6.bO;
  var x$2_$_hi = $x_6.bP;
  var offered = ((($x_7 / 60000.0) * ((4.294967296E9 * x$2_$_hi) + (x$2_$_lo >>> 0.0))) + (($thiz.ch.co * $thiz.ch.cF) / 60.0));
  var $x_14 = $thiz.hf;
  var $x_13 = $p_Lfairweir_sim_Simulation$Run__tenantResult__sci_Vector__Lfairweir_sim_TenantResult($thiz, all.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$7$2) => (_$7$2.eg.cp === "chat"))), false));
  var $x_12 = $p_Lfairweir_sim_Simulation$Run__tenantResult__sci_Vector__Lfairweir_sim_TenantResult($thiz, all.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$8$2) => (_$8$2.eg.cp === "batch"))), false));
  var $x_11 = $thiz.io;
  var $x_8 = $uJ($f_sc_IterableOnceOps__sum__s_math_Numeric__O(served.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((s$2) => {
    var $x_9 = s$2;
    var x$3_$_lo = $x_9.fn;
    var x$3_$_hi = $x_9.fo;
    var $x_10 = s$2;
    var x$4_$_lo = $x_10.fl;
    var x$4_$_hi = $x_10.fm;
    var lo = ((x$3_$_lo + x$4_$_lo) | 0);
    var hi = ((((x$3_$_hi + x$4_$_hi) | 0) + (((lo >>> 0) < (x$3_$_lo >>> 0)) | 0)) | 0);
    return $bL(lo, hi);
  }))), $m_s_math_Numeric$LongIsIntegral$()));
  var x$5_$_lo = $x_8.l;
  var x$5_$_hi = $x_8.h;
  return new $c_Lfairweir_sim_Result($x_14, $x_13, $x_12, $x_11, (((4.294967296E9 * x$5_$_hi) + (x$5_$_lo >>> 0.0)) / offered), $f_sc_SeqOps__sortBy__F1__s_math_Ordering__O(all.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$9$2) => (_$9$2.eg.cp === "chat"))), false).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((o$2) => {
    var $x_17 = o$2.eg;
    var $x_16_$_lo = $x_17.eE;
    var $x_16_$_hi = $x_17.eF;
    var $x_15 = o$2;
    return new $c_Lfairweir_sim_ChatPoint($x_16_$_lo, $x_16_$_hi, $x_15.ge, $x_15.gf, o$2.fK);
  }))), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$10$2) => {
    var $x_18 = _$10$2;
    return $bL($x_18.fj, $x_18.fk);
  })), $m_s_math_Ordering$Long$()), served);
}
function $p_Lfairweir_sim_Simulation$Run__tenantResult__sci_Vector__Lfairweir_sim_TenantResult($thiz, outcomes) {
  var waits = $f_sc_SeqOps__sorted__s_math_Ordering__O(outcomes.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$11$2) => _$11$2.fK)), false).aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$12$2) => {
    var $x_1 = _$12$2;
    return $bL($x_1.ge, $x_1.gf);
  }))), $m_s_math_Ordering$Long$());
  var $x_6 = waits.k();
  var $x_5 = outcomes.k();
  var $x_4 = waits.k();
  var $x_3 = $m_Lfairweir_sim_Simulation$().n5(waits, 0.5);
  var $x_2 = $m_Lfairweir_sim_Simulation$().n5(waits, 0.95);
  return new $c_Lfairweir_sim_TenantResult($x_6, (($x_5 - $x_4) | 0), $x_3.l, $x_3.h, $x_2.l, $x_2.h);
}
/** @constructor */
function $c_Lfairweir_sim_Simulation$Run(scenario, strategy) {
  this.ch = null;
  this.hf = null;
  this.l3 = null;
  this.l2 = null;
  this.il = null;
  this.j0 = 0;
  this.j1 = 0;
  this.hV = 0;
  this.hW = 0;
  this.iY = 0;
  this.iZ = 0;
  this.gI = null;
  this.io = 0;
  this.im = null;
  this.iq = null;
  this.ip = null;
  this.he = null;
  this.dG = null;
  this.ch = scenario;
  this.hf = strategy;
  this.l3 = new $c_Lfairweir_sim_Rng(scenario.cN, scenario.cO);
  var x_$_lo = scenario.cN;
  var x_$_hi = scenario.cO;
  var lo = ((1 + x_$_lo) | 0);
  var hi = ((x_$_hi + ((lo === 0) | 0)) | 0);
  this.l2 = new $c_Lfairweir_sim_Rng(lo, hi);
  $m_s_math_Ordering$();
  var f = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((e$2) => {
    var $x_2 = $uJ(e$2.eh);
    var $x_1 = $uJ(e$2.fL);
    return new $c_T2$mcJJ$sp($x_2.l, $x_2.h, $x_1.l, $x_1.h);
  }));
  this.il = new $c_scm_PriorityQueue(new $c_s_math_Ordering$Reverse(new $c_s_math_Ordering$$anon$7(($m_s_math_Ordering$(), new $c_s_math_Ordering$Tuple2Ordering($m_s_math_Ordering$Long$(), $m_s_math_Ordering$Long$())), f)));
  this.j0 = 0;
  this.j1 = 0;
  this.hV = (-1);
  this.hW = 2147483647;
  this.iY = 0;
  this.iZ = 0;
  this.gI = $m_Lfairweir_core_TokenBucket$().kO(scenario.co, scenario.cF, 0, 0);
  this.io = 0;
  this.im = ($m_sci_Vector$(), new $c_sci_VectorBuilder());
  this.iq = $ct_scm_TreeMap__s_math_Ordering__(new $c_scm_TreeMap(), $m_s_math_Ordering$Long$());
  this.ip = $ct_scm_HashMap__(new $c_scm_HashMap());
  this.he = $f_sci_Map__withDefaultValue__O__sci_Map($m_sci_Map$EmptyMap$(), new $c_Lfairweir_core_CostModel(1.0, $m_s_None$()));
  this.dG = $m_Lfairweir_core_FairScheduler$().oy(new $c_Lfairweir_core_Limits(new $c_s_Some(scenario.co), $m_s_None$(), $m_s_None$(), scenario.cF, 0.1), $m_sci_Map$().jd($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [$ct_T2__O__O__(new $c_T2(), $p_Lfairweir_sim_Simulation$Run__lane__T__T(this, "chat"), new $c_Lfairweir_core_TenantPolicy(scenario.de, 2147483647, scenario.cL, scenario.cM)), $ct_T2__O__O__(new $c_T2(), $p_Lfairweir_sim_Simulation$Run__lane__T__T(this, "batch"), new $c_Lfairweir_core_TenantPolicy(scenario.db, 2147483647, scenario.cL, scenario.cM))])), 0, 0);
}
$p = $c_Lfairweir_sim_Simulation$Run.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$Run;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Run() {
}
$h_Lfairweir_sim_Simulation$Run.prototype = $p;
$p.qa = (function() {
  $p_Lfairweir_sim_Simulation$Run__chatArrivals__sci_Vector(this).aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((r$3) => {
    var $x_1 = r$3;
    $p_Lfairweir_sim_Simulation$Run__at__J__Lfairweir_sim_Simulation$Event__V(this, $x_1.eE, $x_1.eF, new $c_Lfairweir_sim_Simulation$Event$Arrive(r$3));
  })));
  var end = this.ch.dc;
  if ((!(end < 1))) {
    var i = 1;
    while (true) {
      $p_Lfairweir_sim_Simulation$Run__startBatch__J__V(this, 0, 0);
      if ((i === end)) {
        break;
      }
      i = ((1 + i) | 0);
    }
  }
  while ((!this.il.g())) {
    matchResult33: {
      var \u03b42$;
      var x43 = this.il.oX();
      if ((x43 !== null)) {
        $uJ(x43.eh);
        var \u03b42$ = x43;
        break matchResult33;
      }
      throw new $c_s_MatchError(x43);
    }
    var $x_2 = $uJ(\u03b42$.eh);
    $p_Lfairweir_sim_Simulation$Run__handle__J__Lfairweir_sim_Simulation$Event__V(this, $x_2.l, $x_2.h, \u03b42$.fM);
  }
  return $p_Lfairweir_sim_Simulation$Run__summarize__sci_Vector__Lfairweir_sim_Result(this, this.im.aS());
});
var $d_Lfairweir_sim_Simulation$Run = new $TypeData().i($c_Lfairweir_sim_Simulation$Run, "fairweir.sim.Simulation$Run", ({
  cT: 1
}));
/** @constructor */
function $c_jl_Math$() {
}
$p = $c_jl_Math$.prototype = new $h_O();
$p.constructor = $c_jl_Math$;
/** @constructor */
function $h_jl_Math$() {
}
$h_jl_Math$.prototype = $p;
$p.kR = (function(a) {
  return ((a > 0.0) ? ((a >= 4.503599627370496E15) ? a : ((4.503599627370496E15 + a) - 4.503599627370496E15)) : ((a < 0.0) ? ((a <= (-4.503599627370496E15)) ? a : (-((4.503599627370496E15 - a) - 4.503599627370496E15))) : a));
});
var $d_jl_Math$ = new $TypeData().i($c_jl_Math$, "java.lang.Math$", ({
  dd: 1
}));
var $n_jl_Math$;
function $m_jl_Math$() {
  if ((!$n_jl_Math$)) {
    $n_jl_Math$ = new $c_jl_Math$();
  }
  return $n_jl_Math$;
}
function $p_jl_System$SystemProperties$__loadSystemPropertiesDict__O($thiz) {
  var result = ({});
  result["java.version"] = "1.8";
  result["java.vm.specification.version"] = "1.8";
  result["java.vm.specification.vendor"] = "Oracle Corporation";
  result["java.vm.specification.name"] = "Java Virtual Machine Specification";
  result["java.vm.name"] = "Scala.js";
  result["java.vm.version"] = "1.23.0";
  result["java.specification.version"] = "1.8";
  result["java.specification.vendor"] = "Oracle Corporation";
  result["java.specification.name"] = "Java Platform API Specification";
  result["file.separator"] = "/";
  result["path.separator"] = ":";
  result["line.separator"] = "\n";
  return result;
}
/** @constructor */
function $c_jl_System$SystemProperties$() {
  this.jq = null;
  this.l5 = null;
  $n_jl_System$SystemProperties$ = this;
  this.jq = $p_jl_System$SystemProperties$__loadSystemPropertiesDict__O(this);
  this.l5 = null;
}
$p = $c_jl_System$SystemProperties$.prototype = new $h_O();
$p.constructor = $c_jl_System$SystemProperties$;
/** @constructor */
function $h_jl_System$SystemProperties$() {
}
$h_jl_System$SystemProperties$.prototype = $p;
$p.kB = (function(key, default$1) {
  if ((this.jq !== null)) {
    var dict = this.jq;
    var $x_1 = ((!(!$m_jl_Utils$Cache$().hg.call(dict, key))) ? dict[key] : default$1);
  } else {
    var $x_1 = this.l5.kB(key, default$1);
  }
  return $x_1;
});
var $d_jl_System$SystemProperties$ = new $TypeData().i($c_jl_System$SystemProperties$, "java.lang.System$SystemProperties$", ({
  dl: 1
}));
var $n_jl_System$SystemProperties$;
function $m_jl_System$SystemProperties$() {
  if ((!$n_jl_System$SystemProperties$)) {
    $n_jl_System$SystemProperties$ = new $c_jl_System$SystemProperties$();
  }
  return $n_jl_System$SystemProperties$;
}
/** @constructor */
function $c_jl_Utils$Cache$() {
  this.hg = null;
  $n_jl_Utils$Cache$ = this;
  this.hg = Object.prototype.hasOwnProperty;
}
$p = $c_jl_Utils$Cache$.prototype = new $h_O();
$p.constructor = $c_jl_Utils$Cache$;
/** @constructor */
function $h_jl_Utils$Cache$() {
}
$h_jl_Utils$Cache$.prototype = $p;
var $d_jl_Utils$Cache$ = new $TypeData().i($c_jl_Utils$Cache$, "java.lang.Utils$Cache$", ({
  dn: 1
}));
var $n_jl_Utils$Cache$;
function $m_jl_Utils$Cache$() {
  if ((!$n_jl_Utils$Cache$)) {
    $n_jl_Utils$Cache$ = new $c_jl_Utils$Cache$();
  }
  return $n_jl_Utils$Cache$;
}
function $f_jl_Void__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Void__hashCode__I($thiz) {
  return 0;
}
function $f_jl_Void__toString__T($thiz) {
  return "undefined";
}
function $isArrayOf_jl_Void(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bt)));
}
var $d_jl_Void = new $TypeData().i(0, "java.lang.Void", ({
  bt: 1
}), ((x) => (x === (void 0))));
function $p_jl_reflect_Array$__mismatch__O__E($thiz, array) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "argument type mismatch");
}
/** @constructor */
function $c_jl_reflect_Array$() {
}
$p = $c_jl_reflect_Array$.prototype = new $h_O();
$p.constructor = $c_jl_reflect_Array$;
/** @constructor */
function $h_jl_reflect_Array$() {
}
$h_jl_reflect_Array$.prototype = $p;
$p.R = (function(array) {
  if ((array instanceof $ac_O)) {
    return array.a.length;
  } else if ((array instanceof $ac_Z)) {
    return array.a.length;
  } else if ((array instanceof $ac_C)) {
    return array.a.length;
  } else if ((array instanceof $ac_B)) {
    return array.a.length;
  } else if ((array instanceof $ac_S)) {
    return array.a.length;
  } else if ((array instanceof $ac_I)) {
    return array.a.length;
  } else if ((array instanceof $ac_J)) {
    return ((array.a.length >>> 1) | 0);
  } else if ((array instanceof $ac_F)) {
    return array.a.length;
  } else {
    if ((!(array instanceof $ac_D))) {
      $p_jl_reflect_Array$__mismatch__O__E(this, array);
    }
    return array.a.length;
  }
});
var $d_jl_reflect_Array$ = new $TypeData().i($c_jl_reflect_Array$, "java.lang.reflect.Array$", ({
  dp: 1
}));
var $n_jl_reflect_Array$;
function $m_jl_reflect_Array$() {
  if ((!$n_jl_reflect_Array$)) {
    $n_jl_reflect_Array$ = new $c_jl_reflect_Array$();
  }
  return $n_jl_reflect_Array$;
}
/** @constructor */
function $c_ju_Arrays$() {
}
$p = $c_ju_Arrays$.prototype = new $h_O();
$p.constructor = $c_ju_Arrays$;
/** @constructor */
function $h_ju_Arrays$() {
}
$h_ju_Arrays$.prototype = $p;
$p.ni = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.cT(a, new $ac_I(a.a.length), 0, end, comparator, ops);
  } else {
    this.d6(a, 0, end, comparator, ops);
  }
});
$p.qo = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(a, new $ac_I(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.d6(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.nj = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var end = ((a.a.length >>> 1) | 0);
  if ((end > 16)) {
    this.cT(a, new $ac_J(((a.a.length >>> 1) | 0)), 0, end, comparator, ops);
  } else {
    this.d6(a, 0, end, comparator, ops);
  }
});
$p.qp = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(a, new $ac_J(((a.a.length >>> 1) | 0)), fromIndex, toIndex, comparator, ops);
  } else {
    this.d6(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.nk = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.cT(a, new $ac_S(a.a.length), 0, end, comparator, ops);
  } else {
    this.d6(a, 0, end, comparator, ops);
  }
});
$p.qq = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(a, new $ac_S(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.d6(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.nh = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.cT(a, new $ac_C(a.a.length), 0, end, comparator, ops);
  } else {
    this.d6(a, 0, end, comparator, ops);
  }
});
$p.qn = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(a, new $ac_C(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.d6(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.ng = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.cT(a, new $ac_B(a.a.length), 0, end, comparator, ops);
  } else {
    this.d6(a, 0, end, comparator, ops);
  }
});
$p.qm = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(a, new $ac_B(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.d6(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.h4 = (function(array, comparator) {
  var comparator$1 = ((comparator === null) ? $m_ju_Arrays$NaturalComparator$() : comparator);
  var ops = $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  var end = array.a.length;
  if ((end > 16)) {
    this.cT(array, $objectGetClass(array).P.Q().P.U(array.a.length), 0, end, comparator$1, ops);
  } else {
    this.d6(array, 0, end, comparator$1, ops);
  }
});
$p.qr = (function(array, fromIndex, toIndex, comparator) {
  var comparator$1 = ((comparator === null) ? $m_ju_Arrays$NaturalComparator$() : comparator);
  var ops = $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.cT(array, $objectGetClass(array).P.Q().P.U(array.a.length), fromIndex, toIndex, comparator$1, ops);
  } else {
    this.d6(array, fromIndex, toIndex, comparator$1, ops);
  }
});
$p.cT = (function(a, temp, start, end, comparator, ops) {
  var length = ((end - start) | 0);
  if ((length > 16)) {
    var middle = ((start + (((length + ((length >>> 31) | 0)) | 0) >> 1)) | 0);
    this.cT(a, temp, start, middle, comparator, ops);
    this.cT(a, temp, middle, end, comparator, ops);
    var outIndex = start;
    var leftInIndex = start;
    var rightInIndex = middle;
    while ((outIndex < end)) {
      if (((leftInIndex < middle) && ((rightInIndex >= end) || (comparator.B(ops.ck(a, leftInIndex), ops.ck(a, rightInIndex)) <= 0)))) {
        ops.dS(temp, outIndex, ops.ck(a, leftInIndex));
        leftInIndex = ((1 + leftInIndex) | 0);
      } else {
        ops.dS(temp, outIndex, ops.ck(a, rightInIndex));
        rightInIndex = ((1 + rightInIndex) | 0);
      }
      outIndex = ((1 + outIndex) | 0);
    }
    temp.r(start, a, start, length);
  } else {
    this.d6(a, start, end, comparator, ops);
  }
});
$p.d6 = (function(a, start, end, comparator, ops) {
  var n = ((end - start) | 0);
  if ((n >= 2)) {
    var aStart = ops.ck(a, start);
    var aStartPlusOne = ops.ck(a, ((1 + start) | 0));
    if ((comparator.B(aStart, aStartPlusOne) > 0)) {
      ops.dS(a, start, aStartPlusOne);
      ops.dS(a, ((1 + start) | 0), aStart);
    }
    var m = 2;
    while ((m < n)) {
      var next = ops.ck(a, ((start + m) | 0));
      if ((comparator.B(next, ops.ck(a, ((((start + m) | 0) - 1) | 0))) < 0)) {
        var iA = start;
        var iB = ((((start + m) | 0) - 1) | 0);
        while ((((iB - iA) | 0) > 1)) {
          var ix = ((((iA + iB) | 0) >>> 1) | 0);
          if ((comparator.B(next, ops.ck(a, ix)) < 0)) {
            iB = ix;
          } else {
            iA = ix;
          }
        }
        var ix$2 = ((iA + ((comparator.B(next, ops.ck(a, iA)) >= 0) | 0)) | 0);
        var i = ((start + m) | 0);
        while ((i > ix$2)) {
          ops.dS(a, i, ops.ck(a, ((i - 1) | 0)));
          i = ((i - 1) | 0);
        }
        ops.dS(a, ix$2, next);
      }
      m = ((1 + m) | 0);
    }
  }
});
$p.oE = (function(a, key) {
  var startIndex = 0;
  var endIndex = a.a.length;
  while (true) {
    if ((startIndex === endIndex)) {
      return (~startIndex);
    } else {
      var mid = ((((startIndex + endIndex) | 0) >>> 1) | 0);
      var elem = a.a[mid];
      var cmp = ((((key > elem) | 0) - ((key < elem) | 0)) | 0);
      if ((cmp < 0)) {
        endIndex = mid;
        continue;
      }
      if ((cmp !== 0)) {
        startIndex = ((1 + mid) | 0);
        continue;
      }
      return mid;
    }
  }
});
$p.mL = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = ((a.a.length >>> 1) | 0);
  if ((((b.a.length >>> 1) | 0) !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a;
    var $x_2 = (i$1 << 1);
    var a$1_$_lo = $x_1[$x_2];
    var a$1_$_hi = $x_1[(($x_2 + 1) | 0)];
    var i$2 = i;
    var $x_3 = b.a;
    var $x_4 = (i$2 << 1);
    var b$1_$_lo = $x_3[$x_4];
    var b$1_$_hi = $x_3[(($x_4 + 1) | 0)];
    if ((!(((a$1_$_lo ^ b$1_$_lo) | (a$1_$_hi ^ b$1_$_hi)) === 0))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.ks = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.mM = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.mK = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.mJ = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.mN = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.p7 = (function(a, value) {
  var toIndex = a.a.length;
  var i = 0;
  while ((i !== toIndex)) {
    var i$1 = i;
    a.a[i$1] = value;
    i = ((1 + i) | 0);
  }
});
$p.ab = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = $objectGetClass(original).P.Q().P.U(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.kp = (function(original, newLength, newType) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = newType.P.Q().P.U(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.my = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_B(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.mC = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_S(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.mA = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_I(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.mB = (function(original, newLength) {
  var b = ((original.a.length >>> 1) | 0);
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_J(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.mz = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_C(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.oV = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_F(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.oU = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_D(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.mD = (function(original, newLength) {
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_Z(newLength);
  original.r(0, ret, 0, copyLength);
  return ret;
});
$p.aL = (function(original, from, to) {
  if ((from > to)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((from + " > ") + to));
  }
  var len = original.a.length;
  var retLength = ((to - from) | 0);
  var b = ((len - from) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = $objectGetClass(original).P.Q().P.U(retLength);
  original.r(from, ret, 0, copyLength);
  return ret;
});
var $d_ju_Arrays$ = new $TypeData().i($c_ju_Arrays$, "java.util.Arrays$", ({
  dq: 1
}));
var $n_ju_Arrays$;
function $m_ju_Arrays$() {
  if ((!$n_ju_Arrays$)) {
    $n_ju_Arrays$ = new $c_ju_Arrays$();
  }
  return $n_ju_Arrays$;
}
function $p_ju_regex_PatternCompiler__parseError__T__E($thiz, desc) {
  throw new $c_ju_regex_PatternSyntaxException(desc, $thiz.bk, $thiz.b);
}
function $p_ju_regex_PatternCompiler__processLeadingEmbeddedFlags__V($thiz) {
  var m = $m_ju_regex_PatternCompiler$().li.exec($thiz.bk);
  if ((m !== null)) {
    var x = m[1];
    if ((x !== (void 0))) {
      var end = x.length;
      var i = 0;
      while ((i < end)) {
        var value = i;
        $thiz.ac = ($thiz.ac | $m_ju_regex_PatternCompiler$().mZ(x.charCodeAt(value)));
        i = ((1 + i) | 0);
      }
    }
    if (((256 & $thiz.ac) !== 0)) {
      $thiz.ac = (64 | $thiz.ac);
    }
    var x$1 = m[2];
    if ((x$1 !== (void 0))) {
      var end$1 = x$1.length;
      var i$1 = 0;
      while ((i$1 < end$1)) {
        var value$1 = i$1;
        $thiz.ac = ($thiz.ac & (~$m_ju_regex_PatternCompiler$().mZ(x$1.charCodeAt(value$1))));
        i$1 = ((1 + i$1) | 0);
      }
    }
    $thiz.b = (($thiz.b + m[0].length) | 0);
  }
}
function $p_ju_regex_PatternCompiler__literal__T__T($thiz, s) {
  var result = "";
  var len = s.length;
  var i = 0;
  while ((i !== len)) {
    var cp = $f_T__codePointAt__I__I(s, i);
    result = (("" + result) + $p_ju_regex_PatternCompiler__literal__I__T($thiz, cp));
    i = ((i + ((cp >= 65536) ? 2 : 1)) | 0);
  }
  return result;
}
function $p_ju_regex_PatternCompiler__literal__I__T($thiz, cp) {
  var s = $m_ju_regex_PatternCompiler$().gn(cp);
  if ((cp < 128)) {
    switch (cp) {
      case 94:
      case 36:
      case 92:
      case 46:
      case 42:
      case 43:
      case 63:
      case 40:
      case 41:
      case 91:
      case 93:
      case 123:
      case 125:
      case 124: {
        return ("\\" + s);
        break;
      }
      default: {
        return (((66 & $thiz.ac) !== 2) ? s : (((((cp - 65) | 0) >>> 0) <= 25) ? ((("[" + s) + $m_ju_regex_PatternCompiler$().gn(((32 + cp) | 0))) + "]") : (((((cp - 97) | 0) >>> 0) <= 25) ? ((("[" + $m_ju_regex_PatternCompiler$().gn(((cp - 32) | 0))) + s) + "]") : s)));
      }
    }
  } else {
    return ((((-1024) & cp) === 56320) ? (("(?:" + s) + ")") : s);
  }
}
function $p_ju_regex_PatternCompiler__skipComments__V($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  while (true) {
    if (($thiz.b !== len)) {
      switch (pattern.charCodeAt($thiz.b)) {
        case 32:
        case 9:
        case 10:
        case 11:
        case 12:
        case 13: {
          $thiz.b = ((1 + $thiz.b) | 0);
          continue;
          break;
        }
        case 35: {
          $thiz.kH();
          continue;
          break;
        }
      }
    }
    break;
  }
}
function $p_ju_regex_PatternCompiler__compileRepeater__I__T__T($thiz, compiledGroupCountBeforeThisToken, compiledToken) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var startOfRepeater = $thiz.b;
  var repeaterDispatchChar = ((startOfRepeater === len) ? 46 : pattern.charCodeAt(startOfRepeater));
  if (((((repeaterDispatchChar === 42) || (repeaterDispatchChar === 63)) || (repeaterDispatchChar === 43)) || (repeaterDispatchChar === 123))) {
    switch (compiledToken.charCodeAt(0)) {
      case 94:
      case 36: {
        var isTokenAnAssertion = true;
        break;
      }
      case 40: {
        var isTokenAnAssertion = ((compiledToken.charCodeAt(1) === 63) && (compiledToken.charCodeAt(2) !== 58));
        break;
      }
      case 92: {
        var c = compiledToken.charCodeAt(1);
        var isTokenAnAssertion = ((c === 66) || (c === 98));
        break;
      }
      default: {
        var isTokenAnAssertion = false;
      }
    }
    var wrappedToken = (isTokenAnAssertion ? (("(?:" + compiledToken) + ")") : compiledToken);
    var baseRepeater = $p_ju_regex_PatternCompiler__parseBaseRepeater__C__T($thiz, repeaterDispatchChar);
    if (($thiz.b !== len)) {
      switch (pattern.charCodeAt($thiz.b)) {
        case 43: {
          $thiz.b = ((1 + $thiz.b) | 0);
          return $p_ju_regex_PatternCompiler__buildPossessiveQuantifier__I__T__T__T($thiz, compiledGroupCountBeforeThisToken, wrappedToken, baseRepeater);
          break;
        }
        case 63: {
          $thiz.b = ((1 + $thiz.b) | 0);
          return ((("" + wrappedToken) + baseRepeater) + "?");
          break;
        }
        default: {
          return (("" + wrappedToken) + baseRepeater);
        }
      }
    } else {
      return (("" + wrappedToken) + baseRepeater);
    }
  } else {
    return compiledToken;
  }
}
function $p_ju_regex_PatternCompiler__parseBaseRepeater__C__T($thiz, repeaterDispatchChar) {
  var pattern = $thiz.bk;
  var startOfRepeater = $thiz.b;
  $thiz.b = ((1 + $thiz.b) | 0);
  if ((repeaterDispatchChar === 123)) {
    var len = pattern.length;
    if ((($thiz.b === len) || (!((((pattern.charCodeAt($thiz.b) - 48) | 0) >>> 0) <= 9)))) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal repetition");
    }
    while ((($thiz.b !== len) && ((((pattern.charCodeAt($thiz.b) - 48) | 0) >>> 0) <= 9))) {
      $thiz.b = ((1 + $thiz.b) | 0);
    }
    if (($thiz.b === len)) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal repetition");
    }
    if ((pattern.charCodeAt($thiz.b) === 44)) {
      $thiz.b = ((1 + $thiz.b) | 0);
      while ((($thiz.b !== len) && ((((pattern.charCodeAt($thiz.b) - 48) | 0) >>> 0) <= 9))) {
        $thiz.b = ((1 + $thiz.b) | 0);
      }
    }
    if ((($thiz.b === len) || (pattern.charCodeAt($thiz.b) !== 125))) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal repetition");
    }
    $thiz.b = ((1 + $thiz.b) | 0);
  }
  return pattern.substring(startOfRepeater, $thiz.b);
}
function $p_ju_regex_PatternCompiler__buildPossessiveQuantifier__I__T__T__T($thiz, compiledGroupCountBeforeThisToken, compiledToken, baseRepeater) {
  var end = ($thiz.cX.length | 0);
  var i = 0;
  while ((i < end)) {
    var value = i;
    var mapped = ($thiz.cX[value] | 0);
    if ((mapped > compiledGroupCountBeforeThisToken)) {
      $thiz.cX[value] = ((1 + mapped) | 0);
    }
    i = ((1 + i) | 0);
  }
  var amendedToken = compiledToken.replace($m_ju_regex_PatternCompiler$().lj, ((arg1$2, arg2$2, arg3$2) => {
    var num = arg2$2.length;
    var t = ((num >>> 31) | 0);
    if (((((1 & ((num + t) | 0)) - t) | 0) === 0)) {
      return arg1$2;
    } else {
      var groupNumber = (parseInt(arg3$2, 10) | 0);
      return ((groupNumber > compiledGroupCountBeforeThisToken) ? (("" + arg2$2) + ((1 + groupNumber) | 0)) : arg1$2);
    }
  }));
  $thiz.cW = ((1 + $thiz.cW) | 0);
  var myGroupNumber = ((1 + compiledGroupCountBeforeThisToken) | 0);
  return ((((("(?:(?=(" + amendedToken) + baseRepeater) + "))\\") + myGroupNumber) + ")");
}
function $p_ju_regex_PatternCompiler__compileEscape__T($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  if ((((1 + $thiz.b) | 0) === len)) {
    $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\ at end of pattern");
  }
  $thiz.b = ((1 + $thiz.b) | 0);
  var index = $thiz.b;
  var dispatchChar = pattern.charCodeAt(index);
  switch (dispatchChar) {
    case 100:
    case 68:
    case 104:
    case 72:
    case 115:
    case 83:
    case 118:
    case 86:
    case 119:
    case 87:
    case 112:
    case 80: {
      var cls = $p_ju_regex_PatternCompiler__parsePredefinedCharacterClass__C__ju_regex_PatternCompiler$CompiledCharClass($thiz, dispatchChar);
      var x1$2 = cls.it;
      switch (x1$2) {
        case 0: {
          return (("\\p{" + cls.dV) + "}");
          break;
        }
        case 1: {
          return (("\\P{" + cls.dV) + "}");
          break;
        }
        case 2: {
          return (("[" + cls.dV) + "]");
          break;
        }
        case 3: {
          return $m_ju_regex_PatternCompiler$().jh(cls.dV);
          break;
        }
        default: {
          throw new $c_jl_AssertionError(x1$2);
        }
      }
      break;
    }
    case 98: {
      if ((pattern.substring($thiz.b, ((4 + $thiz.b) | 0)) === "b{g}")) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\b{g} is not supported");
      } else if (((320 & $thiz.ac) !== 0)) {
        $thiz.h1("\\b with UNICODE_CASE", "2018");
      } else {
        $thiz.b = ((1 + $thiz.b) | 0);
        return "\\b";
      }
      break;
    }
    case 66: {
      if (((320 & $thiz.ac) !== 0)) {
        $thiz.h1("\\B with UNICODE_CASE", "2018");
      } else {
        $thiz.b = ((1 + $thiz.b) | 0);
        return "\\B";
      }
      break;
    }
    case 65: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return "^";
      break;
    }
    case 71: {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\G in the middle of a pattern is not supported");
      break;
    }
    case 90: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return (("(?=" + (((1 & $thiz.ac) !== 0) ? "\n" : "(?:\r\n?|[\n\u0085\u2028\u2029])")) + "?$)");
      break;
    }
    case 122: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return "$";
      break;
    }
    case 82: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return "(?:\r\n|[\n-\r\u0085\u2028\u2029])";
      break;
    }
    case 88: {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\X is not supported");
      break;
    }
    case 49:
    case 50:
    case 51:
    case 52:
    case 53:
    case 54:
    case 55:
    case 56:
    case 57: {
      var start = $thiz.b;
      var end = ((1 + start) | 0);
      while (true) {
        if (((end !== len) && ((((pattern.charCodeAt(end) - 48) | 0) >>> 0) <= 9))) {
          var s = pattern.substring(start, ((1 + end) | 0));
          var $x_1 = ((parseInt(s, 10) | 0) <= ((($thiz.cX.length | 0) - 1) | 0));
        } else {
          var $x_1 = false;
        }
        if ($x_1) {
          end = ((1 + end) | 0);
        } else {
          break;
        }
      }
      var groupString = pattern.substring(start, end);
      var groupNumber = (parseInt(groupString, 10) | 0);
      if ((groupNumber > ((($thiz.cX.length | 0) - 1) | 0))) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, (("numbered capturing group <" + groupNumber) + "> does not exist"));
      }
      var compiledGroupNumber = ($thiz.cX[groupNumber] | 0);
      $thiz.b = end;
      return (("(?:\\" + compiledGroupNumber) + ")");
      break;
    }
    case 107: {
      $thiz.b = ((1 + $thiz.b) | 0);
      if ((($thiz.b === len) || (pattern.charCodeAt($thiz.b) !== 60))) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\k is not followed by '<' for named capturing group");
      }
      $thiz.b = ((1 + $thiz.b) | 0);
      var groupName = $p_ju_regex_PatternCompiler__parseGroupName__T($thiz);
      var dict = $thiz.hh;
      if ((!(!(!$m_jl_Utils$Cache$().hg.call(dict, groupName))))) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, (("named capturing group <" + groupName) + "> does not exit"));
      }
      var groupNumber$2 = (dict[groupName] | 0);
      var compiledGroupNumber$2 = ($thiz.cX[groupNumber$2] | 0);
      $thiz.b = ((1 + $thiz.b) | 0);
      return (("(?:\\" + compiledGroupNumber$2) + ")");
      break;
    }
    case 81: {
      var start$2 = ((1 + $thiz.b) | 0);
      var end$2 = (pattern.indexOf("\\E", start$2) | 0);
      if ((end$2 < 0)) {
        $thiz.b = pattern.length;
        return $p_ju_regex_PatternCompiler__literal__T__T($thiz, pattern.substring(start$2));
      } else {
        $thiz.b = ((2 + end$2) | 0);
        return $p_ju_regex_PatternCompiler__literal__T__T($thiz, pattern.substring(start$2, end$2));
      }
      break;
    }
    default: {
      return $p_ju_regex_PatternCompiler__literal__I__T($thiz, $p_ju_regex_PatternCompiler__parseSingleCodePointEscape__I($thiz));
    }
  }
}
function $p_ju_regex_PatternCompiler__parseSingleCodePointEscape__I($thiz) {
  var pattern = $thiz.bk;
  var x1 = $f_T__codePointAt__I__I(pattern, $thiz.b);
  switch (x1) {
    case 48: {
      return $p_ju_regex_PatternCompiler__parseOctalEscape__I($thiz);
      break;
    }
    case 120: {
      return $p_ju_regex_PatternCompiler__parseHexEscape__I($thiz);
      break;
    }
    case 117: {
      return $p_ju_regex_PatternCompiler__parseUnicodeHexEscape__I($thiz);
      break;
    }
    case 78: {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "\\N is not supported");
      break;
    }
    case 97: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 7;
      break;
    }
    case 116: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 9;
      break;
    }
    case 110: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 10;
      break;
    }
    case 102: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 12;
      break;
    }
    case 114: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 13;
      break;
    }
    case 101: {
      $thiz.b = ((1 + $thiz.b) | 0);
      return 27;
      break;
    }
    case 99: {
      $thiz.b = ((1 + $thiz.b) | 0);
      if (($thiz.b === pattern.length)) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal control escape sequence");
      }
      var cp = $f_T__codePointAt__I__I(pattern, $thiz.b);
      $thiz.b = (($thiz.b + ((cp >= 65536) ? 2 : 1)) | 0);
      return (64 ^ cp);
      break;
    }
    default: {
      if ((((((x1 - 65) | 0) >>> 0) <= 25) || ((((x1 - 97) | 0) >>> 0) <= 25))) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal/unsupported escape sequence");
      }
      $thiz.b = (($thiz.b + ((x1 >= 65536) ? 2 : 1)) | 0);
      return x1;
    }
  }
}
function $p_ju_regex_PatternCompiler__parseOctalEscape__I($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var start = $thiz.b;
  var d1 = ((((1 + start) | 0) < len) ? ((pattern.charCodeAt(((1 + start) | 0)) - 48) | 0) : (-1));
  if (((d1 >>> 0) > 7)) {
    $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal octal escape sequence");
  }
  var d2 = ((((2 + start) | 0) < len) ? ((pattern.charCodeAt(((2 + start) | 0)) - 48) | 0) : (-1));
  if (((d2 >>> 0) > 7)) {
    $thiz.b = ((2 + $thiz.b) | 0);
    return d1;
  } else if ((d1 > 3)) {
    $thiz.b = ((3 + $thiz.b) | 0);
    return (((d1 << 3) + d2) | 0);
  } else {
    var d3 = ((((3 + start) | 0) < len) ? ((pattern.charCodeAt(((3 + start) | 0)) - 48) | 0) : (-1));
    if (((d3 >>> 0) > 7)) {
      $thiz.b = ((3 + $thiz.b) | 0);
      return (((d1 << 3) + d2) | 0);
    } else {
      $thiz.b = ((4 + $thiz.b) | 0);
      return (((((d1 << 6) + (d2 << 3)) | 0) + d3) | 0);
    }
  }
}
function $p_ju_regex_PatternCompiler__parseHexEscape__I($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var start = ((1 + $thiz.b) | 0);
  if (((start !== len) && (pattern.charCodeAt(start) === 123))) {
    var innerStart = ((1 + start) | 0);
    var innerEnd = (pattern.indexOf("}", innerStart) | 0);
    if ((innerEnd < 0)) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed hexadecimal escape sequence");
    }
    var cp = $p_ju_regex_PatternCompiler__parseHexCodePoint__I__I__T__I($thiz, innerStart, innerEnd, "hexadecimal");
    $thiz.b = ((1 + innerEnd) | 0);
    return cp;
  } else {
    var cp$2 = $p_ju_regex_PatternCompiler__parseHexCodePoint__I__I__T__I($thiz, start, ((2 + start) | 0), "hexadecimal");
    $thiz.b = ((2 + start) | 0);
    return cp$2;
  }
}
function $p_ju_regex_PatternCompiler__parseUnicodeHexEscape__I($thiz) {
  var pattern = $thiz.bk;
  var start = ((1 + $thiz.b) | 0);
  var end = ((4 + start) | 0);
  var codeUnit = $p_ju_regex_PatternCompiler__parseHexCodePoint__I__I__T__I($thiz, start, end, "Unicode");
  $thiz.b = end;
  var lowStart = ((2 + end) | 0);
  var lowEnd = ((4 + lowStart) | 0);
  if (((((-1024) & codeUnit) === 55296) && (pattern.substring(end, lowStart) === "\\u"))) {
    var low = $p_ju_regex_PatternCompiler__parseHexCodePoint__I__I__T__I($thiz, lowStart, lowEnd, "Unicode");
    if ((((-1024) & low) === 56320)) {
      $thiz.b = lowEnd;
      return ((((64 + (1023 & codeUnit)) | 0) << 10) | (1023 & low));
    } else {
      return codeUnit;
    }
  } else {
    return codeUnit;
  }
}
function $p_ju_regex_PatternCompiler__parseHexCodePoint__I__I__T__I($thiz, start, end, nameForError) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  if (((end === start) || (end > len))) {
    $p_ju_regex_PatternCompiler__parseError__T__E($thiz, (("Illegal " + nameForError) + " escape sequence"));
  }
  var i = start;
  while ((i < end)) {
    var value = i;
    var c = pattern.charCodeAt(value);
    if ((!((((((c - 48) | 0) >>> 0) <= 9) || ((((c - 65) | 0) >>> 0) <= 5)) || ((((c - 97) | 0) >>> 0) <= 5)))) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, (("Illegal " + nameForError) + " escape sequence"));
    }
    i = ((1 + i) | 0);
  }
  if ((((end - start) | 0) > 6)) {
    var cp = 1114112;
  } else {
    var s = pattern.substring(start, end);
    var cp = (parseInt(s, 16) | 0);
  }
  if ((cp > 1114111)) {
    $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Hexadecimal codepoint is too big");
  }
  return cp;
}
function $p_ju_regex_PatternCompiler__parsePredefinedCharacterClass__C__ju_regex_PatternCompiler$CompiledCharClass($thiz, dispatchChar) {
  $thiz.b = ((1 + $thiz.b) | 0);
  switch (dispatchChar) {
    case 100:
    case 68: {
      var positive = $m_ju_regex_PatternCompiler$().ld;
      break;
    }
    case 104:
    case 72: {
      var positive = $m_ju_regex_PatternCompiler$().lg;
      break;
    }
    case 115:
    case 83: {
      var positive = $m_ju_regex_PatternCompiler$().le;
      break;
    }
    case 118:
    case 86: {
      var positive = $m_ju_regex_PatternCompiler$().lh;
      break;
    }
    case 119:
    case 87: {
      var positive = $m_ju_regex_PatternCompiler$().lf;
      break;
    }
    case 112:
    case 80: {
      var positive = $p_ju_regex_PatternCompiler__parsePCharacterClass__ju_regex_PatternCompiler$CompiledCharClass($thiz);
      break;
    }
    default: {
      var positive;
      throw new $c_jl_AssertionError($bC(dispatchChar));
    }
  }
  return ((dispatchChar >= 97) ? positive : positive.pK());
}
function $p_ju_regex_PatternCompiler__parsePCharacterClass__ju_regex_PatternCompiler$CompiledCharClass($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var start = $thiz.b;
  if ((start === len)) {
    var property = "?";
  } else if ((pattern.charCodeAt(start) === 123)) {
    var innerStart = ((1 + start) | 0);
    var innerEnd = (pattern.indexOf("}", innerStart) | 0);
    if ((innerEnd < 0)) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed character family");
    }
    $thiz.b = innerEnd;
    var property = pattern.substring(innerStart, innerEnd);
  } else {
    var property = pattern.substring(start, ((1 + start) | 0));
  }
  var dict = $m_ju_regex_PatternCompiler$().jv;
  if ((!(!(!$m_jl_Utils$Cache$().hg.call(dict, property))))) {
    $thiz.h1("Unicode character family", "2018");
  }
  var property2 = ((((66 & $thiz.ac) === 2) && ((property === "Lower") || (property === "Upper"))) ? "Alpha" : property);
  var dict$1 = $m_ju_regex_PatternCompiler$().jv;
  var result = dict$1[property2];
  $thiz.b = ((1 + $thiz.b) | 0);
  return result;
}
function $p_ju_regex_PatternCompiler__compileCharacterClass__T($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  $thiz.b = ((1 + $thiz.b) | 0);
  var isNegated = (($thiz.b !== len) && (pattern.charCodeAt($thiz.b) === 94));
  if (isNegated) {
    $thiz.b = ((1 + $thiz.b) | 0);
  }
  var builder = new $c_ju_regex_PatternCompiler$CharacterClassBuilder(((66 & $thiz.ac) === 2), isNegated);
  while (($thiz.b !== len)) {
    var x1 = $f_T__codePointAt__I__I(pattern, $thiz.b);
    matchResult: {
      switch (x1) {
        case 93: {
          $thiz.b = ((1 + $thiz.b) | 0);
          return builder.pa();
          break;
        }
        case 38: {
          $thiz.b = ((1 + $thiz.b) | 0);
          if ((($thiz.b !== len) && (pattern.charCodeAt($thiz.b) === 38))) {
            $thiz.b = ((1 + $thiz.b) | 0);
            builder.qu();
            break matchResult;
          } else {
            $p_ju_regex_PatternCompiler__processRangeOrSingleCodePoint$1__I__I__T__ju_regex_PatternCompiler$CharacterClassBuilder__V($thiz, 38, len, pattern, builder);
            break matchResult;
          }
          break;
        }
        case 91: {
          $p_ju_regex_PatternCompiler$CharacterClassBuilder__addAlternative__T__V(builder, $p_ju_regex_PatternCompiler__compileCharacterClass__T($thiz));
          break matchResult;
          break;
        }
        case 92: {
          $thiz.b = ((1 + $thiz.b) | 0);
          if (($thiz.b === len)) {
            $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal escape sequence");
          }
          var index$2 = $thiz.b;
          var c2 = pattern.charCodeAt(index$2);
          switch (c2) {
            case 100:
            case 68:
            case 104:
            case 72:
            case 115:
            case 83:
            case 118:
            case 86:
            case 119:
            case 87:
            case 112:
            case 80: {
              builder.og($p_ju_regex_PatternCompiler__parsePredefinedCharacterClass__C__ju_regex_PatternCompiler$CompiledCharClass($thiz, c2));
              break matchResult;
              break;
            }
            case 81: {
              $thiz.b = ((1 + $thiz.b) | 0);
              var fromIndex = $thiz.b;
              var end = (pattern.indexOf("\\E", fromIndex) | 0);
              if ((end < 0)) {
                $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed character class");
              }
              builder.oi(pattern, $thiz.b, end);
              $thiz.b = ((2 + end) | 0);
              break matchResult;
              break;
            }
            default: {
              $p_ju_regex_PatternCompiler__processRangeOrSingleCodePoint$1__I__I__T__ju_regex_PatternCompiler$CharacterClassBuilder__V($thiz, $p_ju_regex_PatternCompiler__parseSingleCodePointEscape__I($thiz), len, pattern, builder);
              break matchResult;
            }
          }
          break;
        }
        case 32:
        case 9:
        case 10:
        case 11:
        case 12:
        case 13: {
          if (((4 & $thiz.ac) !== 0)) {
            $thiz.b = ((1 + $thiz.b) | 0);
            break matchResult;
          }
          break;
        }
        case 35: {
          if (((4 & $thiz.ac) !== 0)) {
            $thiz.kH();
            break matchResult;
          }
          break;
        }
      }
      $thiz.b = (($thiz.b + ((x1 >= 65536) ? 2 : 1)) | 0);
      $p_ju_regex_PatternCompiler__processRangeOrSingleCodePoint$1__I__I__T__ju_regex_PatternCompiler$CharacterClassBuilder__V($thiz, x1, len, pattern, builder);
    }
  }
  $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed character class");
}
function $p_ju_regex_PatternCompiler__compileGroup__T($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var start = $thiz.b;
  if (((((1 + start) | 0) === len) || (pattern.charCodeAt(((1 + start) | 0)) !== 63))) {
    $thiz.b = ((1 + start) | 0);
    $thiz.cW = ((1 + $thiz.cW) | 0);
    $thiz.cX.push($thiz.cW);
    return (("(" + $thiz.ic(true)) + ")");
  } else {
    if ((((2 + start) | 0) === len)) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed group");
    }
    var index$1 = ((2 + start) | 0);
    var c1 = pattern.charCodeAt(index$1);
    if ((((c1 === 58) || (c1 === 61)) || (c1 === 33))) {
      $thiz.b = ((3 + start) | 0);
      return ((("" + pattern.substring(start, ((3 + start) | 0))) + $thiz.ic(true)) + ")");
    } else if ((c1 === 60)) {
      if ((((3 + start) | 0) === len)) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed group");
      }
      var index$2 = ((3 + start) | 0);
      var c2 = pattern.charCodeAt(index$2);
      if ((((((c2 - 65) | 0) >>> 0) <= 25) || ((((c2 - 97) | 0) >>> 0) <= 25))) {
        $thiz.b = ((3 + start) | 0);
        var name = $p_ju_regex_PatternCompiler__parseGroupName__T($thiz);
        var dict = $thiz.hh;
        if ((!(!$m_jl_Utils$Cache$().hg.call(dict, name)))) {
          $p_ju_regex_PatternCompiler__parseError__T__E($thiz, (("named capturing group <" + name) + "> is already defined"));
        }
        $thiz.cW = ((1 + $thiz.cW) | 0);
        $thiz.cX.push($thiz.cW);
        var dict$1 = $thiz.hh;
        var value = ((($thiz.cX.length | 0) - 1) | 0);
        dict$1[name] = value;
        $thiz.b = ((1 + $thiz.b) | 0);
        return (("(" + $thiz.ic(true)) + ")");
      } else {
        if (((c2 !== 33) && (c2 !== 61))) {
          $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unknown look-behind group");
        }
        $thiz.h1("Look-behind group", "2018");
      }
    } else if ((c1 === 62)) {
      $thiz.b = ((3 + start) | 0);
      $thiz.cW = ((1 + $thiz.cW) | 0);
      var groupNumber = $thiz.cW;
      return (((("(?:(?=(" + $thiz.ic(true)) + "))\\") + groupNumber) + ")");
    } else {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Embedded flag expression in the middle of a pattern is not supported");
    }
  }
}
function $p_ju_regex_PatternCompiler__parseGroupName__T($thiz) {
  var pattern = $thiz.bk;
  var len = pattern.length;
  var start = $thiz.b;
  while (true) {
    if (($thiz.b !== len)) {
      var index = $thiz.b;
      var c = pattern.charCodeAt(index);
      var $x_1 = ((((((c - 65) | 0) >>> 0) <= 25) || ((((c - 97) | 0) >>> 0) <= 25)) || ((((c - 48) | 0) >>> 0) <= 9));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      $thiz.b = ((1 + $thiz.b) | 0);
    } else {
      break;
    }
  }
  if ((($thiz.b === len) || (pattern.charCodeAt($thiz.b) !== 62))) {
    $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "named capturing group is missing trailing '>'");
  }
  return pattern.substring(start, $thiz.b);
}
function $p_ju_regex_PatternCompiler__processRangeOrSingleCodePoint$1__I__I__T__ju_regex_PatternCompiler$CharacterClassBuilder__V($thiz, startCodePoint, len$2, pattern$3, builder$1) {
  if (((4 & $thiz.ac) !== 0)) {
    $p_ju_regex_PatternCompiler__skipComments__V($thiz);
  }
  if ((($thiz.b !== len$2) && (pattern$3.charCodeAt($thiz.b) === 45))) {
    $thiz.b = ((1 + $thiz.b) | 0);
    if (((4 & $thiz.ac) !== 0)) {
      $p_ju_regex_PatternCompiler__skipComments__V($thiz);
    }
    if (($thiz.b === len$2)) {
      $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Unclosed character class");
    }
    var cpEnd = $f_T__codePointAt__I__I(pattern$3, $thiz.b);
    if (((cpEnd === 91) || (cpEnd === 93))) {
      builder$1.j6(startCodePoint);
      builder$1.j6(45);
    } else {
      $thiz.b = (($thiz.b + ((cpEnd >= 65536) ? 2 : 1)) | 0);
      var endCodePoint = ((cpEnd === 92) ? $p_ju_regex_PatternCompiler__parseSingleCodePointEscape__I($thiz) : cpEnd);
      if ((endCodePoint < startCodePoint)) {
        $p_ju_regex_PatternCompiler__parseError__T__E($thiz, "Illegal character range");
      }
      builder$1.oh(startCodePoint, endCodePoint);
    }
  } else {
    builder$1.j6(startCodePoint);
  }
}
/** @constructor */
function $c_ju_regex_PatternCompiler(pattern, flags) {
  this.bk = null;
  this.ac = 0;
  this.is = false;
  this.b = 0;
  this.cW = 0;
  this.cX = null;
  this.hh = null;
  this.bk = pattern;
  this.ac = flags;
  this.is = false;
  this.b = 0;
  this.cW = 0;
  this.cX = [0];
  this.hh = ({});
}
$p = $c_ju_regex_PatternCompiler.prototype = new $h_O();
$p.constructor = $c_ju_regex_PatternCompiler;
/** @constructor */
function $h_ju_regex_PatternCompiler() {
}
$h_ju_regex_PatternCompiler.prototype = $p;
$p.oL = (function() {
  if (((256 & this.ac) !== 0)) {
    this.ac = (64 | this.ac);
  }
  var isLiteral = ((16 & this.ac) !== 0);
  if ((!isLiteral)) {
    $p_ju_regex_PatternCompiler__processLeadingEmbeddedFlags__V(this);
  }
  if (((128 & this.ac) !== 0)) {
    $p_ju_regex_PatternCompiler__parseError__T__E(this, "CANON_EQ is not supported");
  }
  if (((8 & this.ac) !== 0)) {
    this.h1("MULTILINE", "2018");
  }
  if (((256 & this.ac) !== 0)) {
    this.h1("UNICODE_CHARACTER_CLASS", "2018");
  }
  if (isLiteral) {
    var jsPattern = $p_ju_regex_PatternCompiler__literal__T__T(this, this.bk);
  } else {
    if ((this.bk.substring(this.b, ((2 + this.b) | 0)) === "\\G")) {
      this.is = true;
      this.b = ((2 + this.b) | 0);
    }
    var jsPattern = this.ic(false);
  }
  var baseJSFlags = ($m_ju_regex_PatternCompiler$().ju ? "us" : "u");
  var jsFlags = (((66 & this.ac) === 66) ? (baseJSFlags + "i") : baseJSFlags);
  return new $c_ju_regex_Pattern(this.bk, this.ac, jsPattern, jsFlags, this.is, (((this.cX.length | 0) - 1) | 0), this.cX, this.hh);
});
$p.h1 = (function(purpose, es) {
  $p_ju_regex_PatternCompiler__parseError__T__E(this, (((((((purpose + " is not supported because it requires RegExp features of ECMAScript ") + es) + ".\n") + ((("If you only target environments with ES" + es) + "+, you can enable ES") + es)) + " features with\n") + ("  scalaJSLinkerConfig ~= { _.withESFeatures(_.withESVersion(ESVersion.ES" + es)) + ")) }\nor an equivalent configuration depending on your build tool."));
});
$p.ic = (function(insideGroup) {
  var pattern = this.bk;
  var len = pattern.length;
  var result = "";
  while ((this.b !== len)) {
    var dispatchCP = $f_T__codePointAt__I__I(pattern, this.b);
    matchResult: {
      switch (dispatchCP) {
        case 41: {
          if ((!insideGroup)) {
            $p_ju_regex_PatternCompiler__parseError__T__E(this, "Unmatched closing ')'");
          }
          this.b = ((1 + this.b) | 0);
          return result;
          break;
        }
        case 124: {
          if ((this.is && (!insideGroup))) {
            $p_ju_regex_PatternCompiler__parseError__T__E(this, "\\G is not supported when there is an alternative at the top level");
          }
          this.b = ((1 + this.b) | 0);
          result = (result + "|");
          break matchResult;
          break;
        }
        case 32:
        case 9:
        case 10:
        case 11:
        case 12:
        case 13: {
          if (((4 & this.ac) !== 0)) {
            this.b = ((1 + this.b) | 0);
            break matchResult;
          }
          break;
        }
        case 35: {
          if (((4 & this.ac) !== 0)) {
            this.kH();
            break matchResult;
          }
          break;
        }
        case 63:
        case 42:
        case 43:
        case 123: {
          $p_ju_regex_PatternCompiler__parseError__T__E(this, (("Dangling meta character '" + $m_ju_regex_PatternCompiler$().gn(dispatchCP)) + "'"));
          break;
        }
      }
      var compiledGroupCountBeforeThisToken = this.cW;
      switch (dispatchCP) {
        case 92: {
          var compiledToken = $p_ju_regex_PatternCompiler__compileEscape__T(this);
          break;
        }
        case 91: {
          var compiledToken = $p_ju_regex_PatternCompiler__compileCharacterClass__T(this);
          break;
        }
        case 40: {
          var compiledToken = $p_ju_regex_PatternCompiler__compileGroup__T(this);
          break;
        }
        case 94: {
          this.b = ((1 + this.b) | 0);
          var compiledToken = "^";
          break;
        }
        case 36: {
          this.b = ((1 + this.b) | 0);
          var compiledToken = "$";
          break;
        }
        case 46: {
          this.b = ((1 + this.b) | 0);
          var rejected = (((32 & this.ac) !== 0) ? "" : (((1 & this.ac) !== 0) ? "\n" : "\n\r\u0085\u2028\u2029"));
          var compiledToken = $m_ju_regex_PatternCompiler$().jh(rejected);
          break;
        }
        default: {
          this.b = ((this.b + ((dispatchCP >= 65536) ? 2 : 1)) | 0);
          var compiledToken = $p_ju_regex_PatternCompiler__literal__I__T(this, dispatchCP);
        }
      }
      result = (("" + result) + $p_ju_regex_PatternCompiler__compileRepeater__I__T__T(this, compiledGroupCountBeforeThisToken, compiledToken));
    }
  }
  if (insideGroup) {
    $p_ju_regex_PatternCompiler__parseError__T__E(this, "Unclosed group");
  }
  return result;
});
$p.kH = (function() {
  var pattern = this.bk;
  var len = pattern.length;
  while (true) {
    if ((this.b !== len)) {
      var index = this.b;
      var c = pattern.charCodeAt(index);
      var $x_1 = (!(((((c === 10) || (c === 13)) || (c === 133)) || (c === 8232)) || (c === 8233)));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      this.b = ((1 + this.b) | 0);
    } else {
      break;
    }
  }
});
var $d_ju_regex_PatternCompiler = new $TypeData().i($c_ju_regex_PatternCompiler, "java.util.regex.PatternCompiler", ({
  dD: 1
}));
function $p_ju_regex_PatternCompiler$__featureTest__T__Z($thiz, flags) {
  try {
    new RegExp("", flags);
    return true;
  } catch (e) {
    return false;
  }
}
/** @constructor */
function $c_ju_regex_PatternCompiler$() {
  this.li = null;
  this.lj = null;
  this.nM = false;
  this.nL = false;
  this.ju = false;
  this.ld = null;
  this.nI = null;
  this.lg = null;
  this.le = null;
  this.nJ = null;
  this.lh = null;
  this.lf = null;
  this.nK = null;
  this.jv = null;
  this.nN = null;
  $n_ju_regex_PatternCompiler$ = this;
  this.li = new RegExp("^\\(\\?([idmsuxU]*)(?:-([idmsuxU]*))?\\)");
  this.lj = new RegExp("(\\\\+)(\\d+)", "g");
  this.nM = true;
  this.nL = true;
  this.ju = $p_ju_regex_PatternCompiler$__featureTest__T__Z(this, "us");
  $p_ju_regex_PatternCompiler$__featureTest__T__Z(this, "d");
  this.ld = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "0-9");
  this.nI = new $c_ju_regex_PatternCompiler$CompiledCharClass(0, "Nd");
  this.lg = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\t \u00a0\u1680\u180e\u2000-\u200a\u202f\u205f\u3000");
  this.le = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\t-\r ");
  this.nJ = new $c_ju_regex_PatternCompiler$CompiledCharClass(0, "White_Space");
  this.lh = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\n-\r\u0085\u2028\u2029");
  this.lf = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "a-zA-Z_0-9");
  this.nK = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\\p{Alphabetic}\\p{Mn}\\p{Me}\\p{Mc}\\p{Nd}\\p{Pc}\\p{Join_Control}");
  var r = ({});
  var value = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "a-z");
  r.Lower = value;
  var value$1 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "A-Z");
  r.Upper = value$1;
  var value$2 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\u0000-\u007f");
  r.ASCII = value$2;
  var value$3 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "A-Za-z");
  r.Alpha = value$3;
  var value$4 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "0-9");
  r.Digit = value$4;
  var value$5 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "0-9A-Za-z");
  r.Alnum = value$5;
  var value$6 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "!-/:-@[-`{-~");
  r.Punct = value$6;
  var value$7 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "!-~");
  r.Graph = value$7;
  var value$8 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, " -~");
  r.Print = value$8;
  var value$9 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\t ");
  r.Blank = value$9;
  var value$10 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\u0000-\u001f\u007f");
  r.Cntrl = value$10;
  var value$11 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "0-9A-Fa-f");
  r.XDigit = value$11;
  var value$12 = new $c_ju_regex_PatternCompiler$CompiledCharClass(2, "\t-\r ");
  r.Space = value$12;
  this.jv = r;
  this.nN = new RegExp("(?:^|_)[a-z]", "g");
}
$p = $c_ju_regex_PatternCompiler$.prototype = new $h_O();
$p.constructor = $c_ju_regex_PatternCompiler$;
/** @constructor */
function $h_ju_regex_PatternCompiler$() {
}
$h_ju_regex_PatternCompiler$.prototype = $p;
$p.oK = (function(regex, flags) {
  return new $c_ju_regex_PatternCompiler(regex, flags).oL();
});
$p.mZ = (function(c) {
  switch (c) {
    case 105: {
      return 2;
      break;
    }
    case 100: {
      return 1;
      break;
    }
    case 109: {
      return 8;
      break;
    }
    case 115: {
      return 32;
      break;
    }
    case 117: {
      return 64;
      break;
    }
    case 120: {
      return 4;
      break;
    }
    case 85: {
      return 256;
      break;
    }
    default: {
      throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "bad in-pattern flag");
    }
  }
});
$p.jh = (function(characters) {
  return ((characters !== "") ? (("[^" + characters) + "]") : ($m_ju_regex_PatternCompiler$().ju ? "." : "[\\d\\D]"));
});
$p.gn = (function(codePoint) {
  return String.fromCodePoint(codePoint);
});
var $d_ju_regex_PatternCompiler$ = new $TypeData().i($c_ju_regex_PatternCompiler$, "java.util.regex.PatternCompiler$", ({
  dE: 1
}));
var $n_ju_regex_PatternCompiler$;
function $m_ju_regex_PatternCompiler$() {
  if ((!$n_ju_regex_PatternCompiler$)) {
    $n_ju_regex_PatternCompiler$ = new $c_ju_regex_PatternCompiler$();
  }
  return $n_ju_regex_PatternCompiler$;
}
function $p_ju_regex_PatternCompiler$CharacterClassBuilder__addAlternative__T__V($thiz, alt) {
  if (($thiz.dg === "")) {
    $thiz.dg = alt;
  } else {
    $thiz.dg = (($thiz.dg + "|") + alt);
  }
}
function $p_ju_regex_PatternCompiler$CharacterClassBuilder__conjunctResult__T($thiz) {
  if ($thiz.jx) {
    var negThisSegment = $m_ju_regex_PatternCompiler$().jh($thiz.au);
    return (($thiz.dg === "") ? negThisSegment : (((("(?:(?!" + $thiz.dg) + ")") + negThisSegment) + ")"));
  } else {
    return (($thiz.au === "") ? (($thiz.dg === "") ? "[^\\d\\D]" : (("(?:" + $thiz.dg) + ")")) : (($thiz.dg === "") ? (("[" + $thiz.au) + "]") : (((("(?:" + $thiz.dg) + "|[") + $thiz.au) + "])")));
  }
}
function $p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T($thiz, codePoint) {
  var s = $m_ju_regex_PatternCompiler$().gn(codePoint);
  return (((((((codePoint - 92) | 0) >>> 0) <= 1) || (codePoint === 45)) || (codePoint === 94)) ? ("\\" + s) : s);
}
/** @constructor */
function $c_ju_regex_PatternCompiler$CharacterClassBuilder(asciiCaseInsensitive, isNegated) {
  this.jw = false;
  this.jx = false;
  this.hi = null;
  this.dg = null;
  this.au = null;
  this.jw = asciiCaseInsensitive;
  this.jx = isNegated;
  this.hi = "";
  this.dg = "";
  this.au = "";
}
$p = $c_ju_regex_PatternCompiler$CharacterClassBuilder.prototype = new $h_O();
$p.constructor = $c_ju_regex_PatternCompiler$CharacterClassBuilder;
/** @constructor */
function $h_ju_regex_PatternCompiler$CharacterClassBuilder() {
}
$h_ju_regex_PatternCompiler$CharacterClassBuilder.prototype = $p;
$p.pa = (function() {
  var conjunct = $p_ju_regex_PatternCompiler$CharacterClassBuilder__conjunctResult__T(this);
  return ((this.hi === "") ? conjunct : ((("(?:" + this.hi) + conjunct) + ")"));
});
$p.qu = (function() {
  var conjunct = $p_ju_regex_PatternCompiler$CharacterClassBuilder__conjunctResult__T(this);
  this.hi = (this.hi + (this.jx ? (conjunct + "|") : (("(?=" + conjunct) + ")")));
  this.dg = "";
  this.au = "";
});
$p.og = (function(cls) {
  var x1 = cls.it;
  switch (x1) {
    case 0: {
      this.au = ((this.au + ("\\p{" + cls.dV)) + "}");
      break;
    }
    case 1: {
      this.au = ((this.au + ("\\P{" + cls.dV)) + "}");
      break;
    }
    case 2: {
      this.au = (("" + this.au) + cls.dV);
      break;
    }
    case 3: {
      $p_ju_regex_PatternCompiler$CharacterClassBuilder__addAlternative__T__V(this, $m_ju_regex_PatternCompiler$().jh(cls.dV));
      break;
    }
    default: {
      throw new $c_jl_AssertionError(x1);
    }
  }
});
$p.oi = (function(str, start, end) {
  var i = start;
  while ((i !== end)) {
    var codePoint = $f_T__codePointAt__I__I(str, i);
    this.j6(codePoint);
    i = ((i + ((codePoint >= 65536) ? 2 : 1)) | 0);
  }
});
$p.j6 = (function(codePoint) {
  var s = $p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, codePoint);
  if ((((-1024) & codePoint) === 56320)) {
    this.au = (("" + s) + this.au);
  } else {
    this.au = (("" + this.au) + s);
  }
  if (this.jw) {
    if (((((codePoint - 65) | 0) >>> 0) <= 25)) {
      this.au = (("" + this.au) + $m_ju_regex_PatternCompiler$().gn(((32 + codePoint) | 0)));
    } else if (((((codePoint - 97) | 0) >>> 0) <= 25)) {
      this.au = (("" + this.au) + $m_ju_regex_PatternCompiler$().gn(((codePoint - 32) | 0)));
    }
  }
});
$p.oh = (function(startCodePoint, endCodePoint) {
  var s = (($p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, startCodePoint) + "-") + $p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, endCodePoint));
  if ((((-1024) & startCodePoint) === 56320)) {
    this.au = (s + this.au);
  } else {
    this.au = (this.au + s);
  }
  if (this.jw) {
    var start = ((startCodePoint > 65) ? startCodePoint : 65);
    var end = ((endCodePoint < 90) ? endCodePoint : 90);
    if ((start <= end)) {
      var $x_1 = this.au;
      var start$1 = ((32 + start) | 0);
      var end$1 = ((32 + end) | 0);
      this.au = ($x_1 + (($p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, start$1) + "-") + $p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, end$1)));
    }
    var start$2 = ((startCodePoint > 97) ? startCodePoint : 97);
    var end$2 = ((endCodePoint < 122) ? endCodePoint : 122);
    if ((start$2 <= end$2)) {
      var $x_2 = this.au;
      var start$3 = ((start$2 - 32) | 0);
      var end$3 = ((end$2 - 32) | 0);
      this.au = ($x_2 + (($p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, start$3) + "-") + $p_ju_regex_PatternCompiler$CharacterClassBuilder__literalCodePoint__I__T(this, end$3)));
    }
  }
});
var $d_ju_regex_PatternCompiler$CharacterClassBuilder = new $TypeData().i($c_ju_regex_PatternCompiler$CharacterClassBuilder, "java.util.regex.PatternCompiler$CharacterClassBuilder", ({
  dF: 1
}));
function $p_ju_regex_PatternCompiler$CompiledCharClass__negated$lzycompute__ju_regex_PatternCompiler$CompiledCharClass($thiz) {
  if ((!$thiz.jy)) {
    $thiz.jz = new $c_ju_regex_PatternCompiler$CompiledCharClass((1 ^ $thiz.it), $thiz.dV);
    $thiz.jy = true;
  }
  return $thiz.jz;
}
/** @constructor */
function $c_ju_regex_PatternCompiler$CompiledCharClass(kind, data) {
  this.jz = null;
  this.it = 0;
  this.dV = null;
  this.jy = false;
  this.it = kind;
  this.dV = data;
}
$p = $c_ju_regex_PatternCompiler$CompiledCharClass.prototype = new $h_O();
$p.constructor = $c_ju_regex_PatternCompiler$CompiledCharClass;
/** @constructor */
function $h_ju_regex_PatternCompiler$CompiledCharClass() {
}
$h_ju_regex_PatternCompiler$CompiledCharClass.prototype = $p;
$p.pK = (function() {
  return ((!this.jy) ? $p_ju_regex_PatternCompiler$CompiledCharClass__negated$lzycompute__ju_regex_PatternCompiler$CompiledCharClass(this) : this.jz);
});
var $d_ju_regex_PatternCompiler$CompiledCharClass = new $TypeData().i($c_ju_regex_PatternCompiler$CompiledCharClass, "java.util.regex.PatternCompiler$CompiledCharClass", ({
  dG: 1
}));
function $s_RTLong__remainderUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().q2(alo, ahi, blo, bhi);
}
function $s_RTLong__remainder__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().q1(alo, ahi, blo, bhi);
}
function $s_RTLong__divideUnsigned__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().oY(alo, ahi, blo, bhi);
}
function $s_RTLong__divide__I__I__I__I__J(alo, ahi, blo, bhi) {
  return $m_RTLong$().mF(alo, ahi, blo, bhi);
}
function $s_RTLong__fromDoubleBits__D__O__J(value, fpBitsDataView) {
  fpBitsDataView.setFloat64(0, value, true);
  var lo = (fpBitsDataView.getInt32(0, true) | 0);
  var hi = (fpBitsDataView.getInt32(4, true) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__fromDouble__D__J(value) {
  return $m_RTLong$().eb(value);
}
function $s_RTLong__fromUnsignedInt__I__J(value) {
  return $bL(value, 0);
}
function $s_RTLong__fromInt__I__J(value) {
  var hi = (value >> 31);
  return $bL(value, hi);
}
function $s_RTLong__clz__I__I__I(lo, hi) {
  return ((hi !== 0) ? Math.clz32(hi) : ((32 + Math.clz32(lo)) | 0));
}
function $s_RTLong__toFloat__I__I__F(lo, hi) {
  return Math.fround(((4.294967296E9 * hi) + ((((((-2097152) & (hi ^ (hi >> 10))) === 0) || ((65535 & lo) === 0)) ? lo : (32768 | ((-32768) & lo))) >>> 0.0)));
}
function $s_RTLong__toDouble__I__I__D(lo, hi) {
  return ((4.294967296E9 * hi) + (lo >>> 0.0));
}
function $s_RTLong__toInt__I__I__I(lo, hi) {
  return lo;
}
function $s_RTLong__toString__I__I__T(lo, hi) {
  return $m_RTLong$().kZ(lo, hi);
}
function $s_RTLong__bitsToDouble__I__I__O__D(lo, hi, fpBitsDataView) {
  fpBitsDataView.setInt32(0, lo, true);
  fpBitsDataView.setInt32(4, hi, true);
  return (+fpBitsDataView.getFloat64(0, true));
}
function $s_RTLong__mul__I__I__I__I__J(alo, ahi, blo, bhi) {
  var a0 = (65535 & alo);
  var a1 = ((alo >>> 16) | 0);
  var b0 = (65535 & blo);
  var b1 = ((blo >>> 16) | 0);
  var a0b0 = Math.imul(a0, b0);
  var a1b0 = Math.imul(a1, b0);
  var a0b1 = Math.imul(a0, b1);
  var lo = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi = ((((((((Math.imul(alo, bhi) + Math.imul(ahi, blo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__sub__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = ((alo - blo) | 0);
  var hi = ((((ahi - bhi) | 0) - (((lo >>> 0) > (alo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__add__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = ((alo + blo) | 0);
  var hi = ((((ahi + bhi) | 0) + (((lo >>> 0) < (alo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $s_RTLong__sar__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (((lo >>> n) | 0) | ((hi << 1) << (~n))) : (hi >> n));
  var hi$1 = (((32 & n) === 0) ? (hi >> n) : (hi >> 31));
  return $bL(lo$1, hi$1);
}
function $s_RTLong__shr__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (((lo >>> n) | 0) | ((hi << 1) << (~n))) : ((hi >>> n) | 0));
  var hi$1 = (((32 & n) === 0) ? ((hi >>> n) | 0) : 0);
  return $bL(lo$1, hi$1);
}
function $s_RTLong__shl__I__I__I__J(lo, hi, n) {
  var lo$1 = (((32 & n) === 0) ? (lo << n) : 0);
  var hi$1 = (((32 & n) === 0) ? (((((lo >>> 1) | 0) >>> (~n)) | 0) | (hi << n)) : (lo << n));
  return $bL(lo$1, hi$1);
}
function $s_RTLong__xor__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo ^ blo);
  var hi = (ahi ^ bhi);
  return $bL(lo, hi);
}
function $s_RTLong__and__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo & blo);
  var hi = (ahi & bhi);
  return $bL(lo, hi);
}
function $s_RTLong__or__I__I__I__I__J(alo, ahi, blo, bhi) {
  var lo = (alo | blo);
  var hi = (ahi | bhi);
  return $bL(lo, hi);
}
function $s_RTLong__geu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) >= (blo >>> 0)) : ((ahi >>> 0) > (bhi >>> 0)));
}
function $s_RTLong__gtu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) > (blo >>> 0)) : ((ahi >>> 0) > (bhi >>> 0)));
}
function $s_RTLong__leu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) <= (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)));
}
function $s_RTLong__ltu__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)));
}
function $s_RTLong__ge__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) >= (blo >>> 0)) : (ahi > bhi));
}
function $s_RTLong__gt__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) > (blo >>> 0)) : (ahi > bhi));
}
function $s_RTLong__le__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) <= (blo >>> 0)) : (ahi < bhi));
}
function $s_RTLong__lt__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : (ahi < bhi));
}
function $s_RTLong__notEquals__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return (((alo ^ blo) | (ahi ^ bhi)) !== 0);
}
function $s_RTLong__equals__I__I__I__I__Z(alo, ahi, blo, bhi) {
  return (((alo ^ blo) | (ahi ^ bhi)) === 0);
}
/** @constructor */
function $c_RTLong$() {
}
$p = $c_RTLong$.prototype = new $h_O();
$p.constructor = $c_RTLong$;
/** @constructor */
function $h_RTLong$() {
}
$h_RTLong$.prototype = $p;
$p.kZ = (function(lo, hi) {
  if ((hi === (lo >> 31))) {
    return ("" + lo);
  } else if ((((-2097152) & (hi ^ (hi >> 10))) === 0)) {
    return ("" + ((4.294967296E9 * hi) + (lo >>> 0.0)));
  } else {
    var sign = (hi >> 31);
    var xlo = (lo ^ sign);
    var rlo = ((xlo - sign) | 0);
    var rhi = (((hi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var qHat = (+Math.floor((1.0000000000000265E-9 * aHat)));
    var rHat = ((rlo - Math.imul(1000000000, (qHat | 0.0))) | 0);
    if ((rHat < 0)) {
      qHat = (qHat - 1.0);
      rHat = ((1000000000 + rHat) | 0);
    }
    var this$7 = rHat;
    var remStr = ("" + this$7);
    var $x_1 = qHat;
    var start = remStr.length;
    var s = ((("" + $x_1) + "000000000".substring(start)) + remStr);
    return ((hi < 0) ? ("-" + s) : s);
  }
});
$p.eb = (function(value) {
  if ((value < (-9.223372036854776E18))) {
    return $bL(0, (-2147483648));
  } else if ((value >= 9.223372036854776E18)) {
    return $bL((-1), 2147483647);
  } else {
    var rawLo = (value | 0.0);
    var rawHi = ((2.3283064365386963E-10 * value) | 0.0);
    var hi = (((value < 0.0) && (rawLo !== 0)) ? ((rawHi - 1) | 0) : rawHi);
    return $bL(rawLo, hi);
  }
});
$p.mF = (function(alo, ahi, blo, bhi) {
  var sign = (ahi >> 31);
  var xlo = (alo ^ sign);
  var rlo = ((xlo - sign) | 0);
  var rhi = (((ahi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
  var sign$1 = (bhi >> 31);
  var xlo$1 = (blo ^ sign$1);
  var rlo$1 = ((xlo$1 - sign$1) | 0);
  var rhi$1 = (((bhi ^ sign$1) + (((rlo$1 >>> 0) < (xlo$1 >>> 0)) | 0)) | 0);
  if (((rhi$1 | ((-2097152) & rlo$1)) === 0)) {
    var quotHi = (((rhi >>> 0) / ($checkIntDivisor(rlo$1) >>> 0)) | 0);
    var k = ((rhi - Math.imul(rlo$1, quotHi)) | 0);
    var quotLo = ((((4.294967296E9 * k) + (rlo >>> 0.0)) / rlo$1) | 0.0);
    var absR_$_lo = quotLo;
    var absR_$_hi = quotHi;
  } else {
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var bHat = ((4.294967296E9 * (rhi$1 >>> 0.0)) + (rlo$1 >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & rlo$1);
    var a1 = ((rlo$1 >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    if ((((((rhi - ((((((((Math.imul(rlo$1, hi) + Math.imul(rhi$1, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0)) | 0) - (((((rlo - lo$1) | 0) >>> 0) > (rlo >>> 0)) | 0)) | 0) < 0)) {
      var lo$3 = ((lo - 1) | 0);
      var hi$3 = ((((hi - 1) | 0) + ((lo$3 !== (-1)) | 0)) | 0);
      var absR_$_lo = lo$3;
      var absR_$_hi = hi$3;
    } else {
      var absR_$_lo = lo;
      var absR_$_hi = hi;
    }
  }
  if (((ahi ^ bhi) >= 0)) {
    return $bL(absR_$_lo, absR_$_hi);
  } else {
    var lo$4 = ((-absR_$_lo) | 0);
    var hi$4 = ((((-absR_$_hi) | 0) - ((lo$4 !== 0) | 0)) | 0);
    return $bL(lo$4, hi$4);
  }
});
$p.oY = (function(alo, ahi, blo, bhi) {
  if (((bhi | ((-2097152) & blo)) === 0)) {
    var quotHi = (((ahi >>> 0) / ($checkIntDivisor(blo) >>> 0)) | 0);
    var k = ((ahi - Math.imul(blo, quotHi)) | 0);
    var quotLo = ((((4.294967296E9 * k) + (alo >>> 0.0)) / blo) | 0.0);
    return $bL(quotLo, quotHi);
  } else if ((bhi >= 0)) {
    var aHat = ((4.294967296E9 * (ahi >>> 0.0)) + (alo >>> 0.0));
    var bHat = ((4.294967296E9 * (bhi >>> 0.0)) + (blo >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & blo);
    var a1 = ((blo >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    if ((((((ahi - ((((((((Math.imul(blo, hi) + Math.imul(bhi, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0)) | 0) - (((((alo - lo$1) | 0) >>> 0) > (alo >>> 0)) | 0)) | 0) < 0)) {
      var lo$3 = ((lo - 1) | 0);
      var hi$3 = ((((hi - 1) | 0) + ((lo$3 !== (-1)) | 0)) | 0);
      return $bL(lo$3, hi$3);
    } else {
      return $bL(lo, hi);
    }
  } else if (((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)))) {
    return $bL(0, 0);
  } else {
    return $bL(1, 0);
  }
});
$p.q1 = (function(alo, ahi, blo, bhi) {
  var sign = (ahi >> 31);
  var xlo = (alo ^ sign);
  var rlo = ((xlo - sign) | 0);
  var rhi = (((ahi ^ sign) + (((rlo >>> 0) < (xlo >>> 0)) | 0)) | 0);
  var sign$1 = (bhi >> 31);
  var xlo$1 = (blo ^ sign$1);
  var rlo$1 = ((xlo$1 - sign$1) | 0);
  var rhi$1 = (((bhi ^ sign$1) + (((rlo$1 >>> 0) < (xlo$1 >>> 0)) | 0)) | 0);
  if (((rhi$1 | ((-2097152) & rlo$1)) === 0)) {
    var k$2 = (((rhi >>> 0) % ($checkIntDivisor(rlo$1) >>> 0)) | 0);
    var quotLo$2 = ((((4.294967296E9 * k$2) + (rlo >>> 0.0)) / rlo$1) | 0.0);
    var remLo = ((rlo - Math.imul(rlo$1, quotLo$2)) | 0);
    var absR_$_lo = remLo;
    var absR_$_hi = 0;
  } else {
    var aHat = ((4.294967296E9 * (rhi >>> 0.0)) + (rlo >>> 0.0));
    var bHat = ((4.294967296E9 * (rhi$1 >>> 0.0)) + (rlo$1 >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & rlo$1);
    var a1 = ((rlo$1 >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    var hi$1 = ((((((((Math.imul(rlo$1, hi) + Math.imul(rhi$1, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
    var lo$2 = ((rlo - lo$1) | 0);
    var hi$2 = ((((rhi - hi$1) | 0) - (((lo$2 >>> 0) > (rlo >>> 0)) | 0)) | 0);
    if ((hi$2 < 0)) {
      var lo$3 = ((lo$2 + rlo$1) | 0);
      var hi$3 = ((((hi$2 + rhi$1) | 0) + (((lo$3 >>> 0) < (lo$2 >>> 0)) | 0)) | 0);
      var absR_$_lo = lo$3;
      var absR_$_hi = hi$3;
    } else {
      var absR_$_lo = lo$2;
      var absR_$_hi = hi$2;
    }
  }
  if ((ahi < 0)) {
    var lo$4 = ((-absR_$_lo) | 0);
    var hi$4 = ((((-absR_$_hi) | 0) - ((lo$4 !== 0) | 0)) | 0);
    return $bL(lo$4, hi$4);
  } else {
    return $bL(absR_$_lo, absR_$_hi);
  }
});
$p.q2 = (function(alo, ahi, blo, bhi) {
  if (((bhi | ((-2097152) & blo)) === 0)) {
    var k$2 = (((ahi >>> 0) % ($checkIntDivisor(blo) >>> 0)) | 0);
    var quotLo$2 = ((((4.294967296E9 * k$2) + (alo >>> 0.0)) / blo) | 0.0);
    var remLo = ((alo - Math.imul(blo, quotLo$2)) | 0);
    return $bL(remLo, 0);
  } else if ((bhi >= 0)) {
    var aHat = ((4.294967296E9 * (ahi >>> 0.0)) + (alo >>> 0.0));
    var bHat = ((4.294967296E9 * (bhi >>> 0.0)) + (blo >>> 0.0));
    var x$1 = ((aHat / bHat) + 0.00390625);
    var lo = (x$1 | 0.0);
    var hi = ((2.3283064365386963E-10 * x$1) | 0.0);
    var a0 = (65535 & blo);
    var a1 = ((blo >>> 16) | 0);
    var b0 = (65535 & lo);
    var b1 = ((lo >>> 16) | 0);
    var a0b0 = Math.imul(a0, b0);
    var a1b0 = Math.imul(a1, b0);
    var a0b1 = Math.imul(a0, b1);
    var lo$1 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
    var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
    var hi$1 = ((((((((Math.imul(blo, hi) + Math.imul(bhi, lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
    var lo$2 = ((alo - lo$1) | 0);
    var hi$2 = ((((ahi - hi$1) | 0) - (((lo$2 >>> 0) > (alo >>> 0)) | 0)) | 0);
    if ((hi$2 < 0)) {
      var lo$3 = ((lo$2 + blo) | 0);
      var hi$3 = ((((hi$2 + bhi) | 0) + (((lo$3 >>> 0) < (lo$2 >>> 0)) | 0)) | 0);
      return $bL(lo$3, hi$3);
    } else {
      return $bL(lo$2, hi$2);
    }
  } else if (((ahi === bhi) ? ((alo >>> 0) < (blo >>> 0)) : ((ahi >>> 0) < (bhi >>> 0)))) {
    return $bL(alo, ahi);
  } else {
    var lo$4 = ((alo - blo) | 0);
    var hi$4 = ((((ahi - bhi) | 0) - (((lo$4 >>> 0) > (alo >>> 0)) | 0)) | 0);
    return $bL(lo$4, hi$4);
  }
});
var $d_RTLong$ = new $TypeData().i($c_RTLong$, "org.scalajs.linker.runtime.RuntimeLong$", ({
  dI: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
function $p_s_Array$__slowcopy__O__I__O__I__I__V($thiz, src, srcPos, dest, destPos, length) {
  var i = srcPos;
  var j = destPos;
  var srcUntil = ((srcPos + length) | 0);
  while ((i < srcUntil)) {
    $m_sr_ScalaRunTime$().dx(dest, j, $m_sr_ScalaRunTime$().aR(src, i));
    i = ((1 + i) | 0);
    j = ((1 + j) | 0);
  }
}
function $p_s_Array$__newUnitArray__I__Ajl_Void($thiz, len) {
  var result = new ($d_jl_Void.r().C)(len);
  $m_ju_Arrays$().p7(result, (void 0));
  return result;
}
/** @constructor */
function $c_s_Array$() {
}
$p = $c_s_Array$.prototype = new $h_O();
$p.constructor = $c_s_Array$;
/** @constructor */
function $h_s_Array$() {
}
$h_s_Array$.prototype = $p;
$p.mT = (function(it, evidence$1) {
  var n = it.q();
  if ((n > (-1))) {
    var elements = evidence$1.c1(n);
    var iterator = it.d();
    var i = 0;
    while ((i < n)) {
      $m_sr_ScalaRunTime$().dx(elements, i, iterator.f());
      i = ((1 + i) | 0);
    }
    return elements;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    var elementClass = evidence$1.bB();
    capacity = 0;
    size = 0;
    var isCharArrayBuilder = (elementClass === $d_C.l());
    jsElems = [];
    var iterator$2 = it.d();
    while (iterator$2.n()) {
      var elem = iterator$2.f();
      var unboxedElem = (isCharArrayBuilder ? $uC(elem) : ((elem === null) ? $m_scm_ArrayBuilder$().ie(elementClass) : elem));
      jsElems.push(unboxedElem);
    }
    return $m_scm_ArrayBuilder$().jm(((elementClass === $d_V.l()) ? $d_jl_Void.l() : (((elementClass === $d_sr_Null$.l()) || (elementClass === $d_sr_Nothing$.l())) ? $d_O.l() : elementClass)), jsElems);
  }
});
$p.dP = (function(src, srcPos, dest, destPos, length) {
  var srcClass = $objectGetClass(src);
  if ((srcClass.P.Z && $objectGetClass(dest).P.R(srcClass.P))) {
    src.r(srcPos, dest, destPos, length);
  } else {
    $p_s_Array$__slowcopy__O__I__O__I__I__V(this, src, srcPos, dest, destPos, length);
  }
});
$p.oT = (function(original, newLength) {
  if ($isArrayOf_jl_Void(original, 1)) {
    return $p_s_Array$__newUnitArray__I__Ajl_Void(this, newLength);
  }
  if ((original instanceof $ac_O)) {
    return $m_ju_Arrays$().ab(original, newLength);
  }
  if ((original instanceof $ac_I)) {
    return $m_ju_Arrays$().mA(original, newLength);
  }
  if ((original instanceof $ac_D)) {
    return $m_ju_Arrays$().oU(original, newLength);
  }
  if ((original instanceof $ac_J)) {
    return $m_ju_Arrays$().mB(original, newLength);
  }
  if ((original instanceof $ac_F)) {
    return $m_ju_Arrays$().oV(original, newLength);
  }
  if ((original instanceof $ac_C)) {
    return $m_ju_Arrays$().mz(original, newLength);
  }
  if ((original instanceof $ac_B)) {
    return $m_ju_Arrays$().my(original, newLength);
  }
  if ((original instanceof $ac_S)) {
    return $m_ju_Arrays$().mC(original, newLength);
  }
  if ((original instanceof $ac_Z)) {
    return $m_ju_Arrays$().mD(original, newLength);
  }
  throw new $c_s_MatchError(original);
});
$p.oS = (function(original, newLength, ct) {
  var runtimeClass = ct.bB();
  if (((runtimeClass !== null) && (runtimeClass === $d_V.l()))) {
    return $p_s_Array$__newUnitArray__I__Ajl_Void(this, newLength);
  } else if (runtimeClass.P.R($objectGetClass(original).P.Q().P)) {
    return (runtimeClass.P.X ? this.oT(original, newLength) : $m_ju_Arrays$().kp(original, newLength, $objectGetClass(runtimeClass.P.U(0))));
  } else {
    var dest = ct.c1(newLength);
    $m_s_Array$().dP(original, 0, dest, 0, $m_jl_reflect_Array$().R(original));
    return dest;
  }
});
$p.mO = (function(xs, ys) {
  if ((xs === ys)) {
    return true;
  }
  if ((xs.a.length !== ys.a.length)) {
    return false;
  }
  var len = xs.a.length;
  var i = 0;
  while ((i < len)) {
    if ((!$m_sr_BoxesRunTime$().o(xs.a[i], ys.a[i]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
var $d_s_Array$ = new $TypeData().i($c_s_Array$, "scala.Array$", ({
  dJ: 1
}));
var $n_s_Array$;
function $m_s_Array$() {
  if ((!$n_s_Array$)) {
    $n_s_Array$ = new $c_s_Array$();
  }
  return $n_s_Array$;
}
/** @constructor */
function $c_s_Array$EmptyArrays$() {
  this.jA = null;
  this.ln = null;
  $n_s_Array$EmptyArrays$ = this;
  this.jA = new $ac_I(0);
  this.ln = new $ac_O(0);
}
$p = $c_s_Array$EmptyArrays$.prototype = new $h_O();
$p.constructor = $c_s_Array$EmptyArrays$;
/** @constructor */
function $h_s_Array$EmptyArrays$() {
}
$h_s_Array$EmptyArrays$.prototype = $p;
var $d_s_Array$EmptyArrays$ = new $TypeData().i($c_s_Array$EmptyArrays$, "scala.Array$EmptyArrays$", ({
  dK: 1
}));
var $n_s_Array$EmptyArrays$;
function $m_s_Array$EmptyArrays$() {
  if ((!$n_s_Array$EmptyArrays$)) {
    $n_s_Array$EmptyArrays$ = new $c_s_Array$EmptyArrays$();
  }
  return $n_s_Array$EmptyArrays$;
}
/** @constructor */
function $c_s_Array$UnapplySeqWrapper$() {
}
$p = $c_s_Array$UnapplySeqWrapper$.prototype = new $h_O();
$p.constructor = $c_s_Array$UnapplySeqWrapper$;
/** @constructor */
function $h_s_Array$UnapplySeqWrapper$() {
}
$h_s_Array$UnapplySeqWrapper$.prototype = $p;
$p.kI = (function(this$, len) {
  return $m_sc_ArrayOps$().kI(this$, len);
});
var $d_s_Array$UnapplySeqWrapper$ = new $TypeData().i($c_s_Array$UnapplySeqWrapper$, "scala.Array$UnapplySeqWrapper$", ({
  dL: 1
}));
var $n_s_Array$UnapplySeqWrapper$;
function $m_s_Array$UnapplySeqWrapper$() {
  if ((!$n_s_Array$UnapplySeqWrapper$)) {
    $n_s_Array$UnapplySeqWrapper$ = new $c_s_Array$UnapplySeqWrapper$();
  }
  return $n_s_Array$UnapplySeqWrapper$;
}
/** @constructor */
function $c_s_LowPriorityImplicits2() {
}
$p = $c_s_LowPriorityImplicits2.prototype = new $h_O();
$p.constructor = $c_s_LowPriorityImplicits2;
/** @constructor */
function $h_s_LowPriorityImplicits2() {
}
$h_s_LowPriorityImplicits2.prototype = $p;
/** @constructor */
function $c_s_Option$() {
}
$p = $c_s_Option$.prototype = new $h_O();
$p.constructor = $c_s_Option$;
/** @constructor */
function $h_s_Option$() {
}
$h_s_Option$.prototype = $p;
$p.pU = (function(xo) {
  return (xo.g() ? $m_sc_Iterable$().cc() : ($m_sc_Iterable$(), new $c_sc_Iterable$$anon$1(xo.a4())));
});
var $d_s_Option$ = new $TypeData().i($c_s_Option$, "scala.Option$", ({
  dS: 1
}));
var $n_s_Option$;
function $m_s_Option$() {
  if ((!$n_s_Option$)) {
    $n_s_Option$ = new $c_s_Option$();
  }
  return $n_s_Option$;
}
function $f_s_Proxy__toString__T($thiz) {
  var $x_1 = $thiz;
  return $s_RTLong__toString__I__I__T($x_1.gg, $x_1.gh);
}
function $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len$1, \u03b4this$2, ord$1) {
  if ((len$1 < 300)) {
    var a = $m_sr_ScalaRunTime$().ms(\u03b4this$2);
    $m_s_util_Sorting$().kY(a, 0, $m_jl_reflect_Array$().R(a), ord$1);
    return a;
  } else {
    if ($d_O.R($objectGetClass(\u03b4this$2).P.Q().P)) {
      var a$2 = $m_ju_Arrays$().kp(\u03b4this$2, len$1, $d_O.r().l());
    } else {
      var dest = new $ac_O(len$1);
      $m_s_Array$().dP(\u03b4this$2, 0, dest, 0, $m_jl_reflect_Array$().R(\u03b4this$2));
      var a$2 = dest;
    }
    $m_ju_Arrays$().h4(a$2, ord$1);
    return $m_s_Array$().oS(a$2, len$1, $m_s_reflect_ClassTag$().kk($objectGetClass(\u03b4this$2).P.Q()));
  }
}
/** @constructor */
function $c_sc_ArrayOps$() {
  this.ls = null;
  $n_sc_ArrayOps$ = this;
  this.ls = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2$2) => $m_sc_ArrayOps$().ls));
}
$p = $c_sc_ArrayOps$.prototype = new $h_O();
$p.constructor = $c_sc_ArrayOps$;
/** @constructor */
function $h_sc_ArrayOps$() {
}
$h_sc_ArrayOps$.prototype = $p;
$p.kI = (function(this$, len) {
  var x = $m_jl_reflect_Array$().R(this$);
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.qt = (function(this$, ord) {
  var len = $m_jl_reflect_Array$().R(this$);
  if ((len <= 1)) {
    return $m_sr_ScalaRunTime$().ms(this$);
  } else if ((this$ instanceof $ac_O)) {
    var a = $m_ju_Arrays$().ab(this$, len);
    $m_ju_Arrays$().h4(a, ord);
    return a;
  } else if ((this$ instanceof $ac_I)) {
    if ((ord === $m_s_math_Ordering$Int$())) {
      var a$2 = $m_ju_Arrays$().mA(this$, len);
      $m_ju_Arrays$().ni(a$2);
      return a$2;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_J)) {
    if ((ord === $m_s_math_Ordering$Long$())) {
      var a$3 = $m_ju_Arrays$().mB(this$, len);
      $m_ju_Arrays$().nj(a$3);
      return a$3;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_C)) {
    if ((ord === $m_s_math_Ordering$Char$())) {
      var a$4 = $m_ju_Arrays$().mz(this$, len);
      $m_ju_Arrays$().nh(a$4);
      return a$4;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_B)) {
    if ((ord === $m_s_math_Ordering$Byte$())) {
      var a$5 = $m_ju_Arrays$().my(this$, len);
      $m_ju_Arrays$().ng(a$5);
      return a$5;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_S)) {
    if ((ord === $m_s_math_Ordering$Short$())) {
      var a$6 = $m_ju_Arrays$().mC(this$, len);
      $m_ju_Arrays$().nk(a$6);
      return a$6;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_Z)) {
    if ((ord === $m_s_math_Ordering$Boolean$())) {
      var a$7 = $m_ju_Arrays$().mD(this$, len);
      $m_s_util_Sorting$().kY(a$7, 0, a$7.a.length, $m_s_math_Ordering$Boolean$());
      return a$7;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else {
    return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
  }
});
var $d_sc_ArrayOps$ = new $TypeData().i($c_sc_ArrayOps$, "scala.collection.ArrayOps$", ({
  e1: 1
}));
var $n_sc_ArrayOps$;
function $m_sc_ArrayOps$() {
  if ((!$n_sc_ArrayOps$)) {
    $n_sc_ArrayOps$ = new $c_sc_ArrayOps$();
  }
  return $n_sc_ArrayOps$;
}
/** @constructor */
function $c_sc_Hashing$() {
}
$p = $c_sc_Hashing$.prototype = new $h_O();
$p.constructor = $c_sc_Hashing$;
/** @constructor */
function $h_sc_Hashing$() {
}
$h_sc_Hashing$.prototype = $p;
$p.cA = (function(hcode) {
  var h = ((hcode + (~(hcode << 9))) | 0);
  h = (h ^ ((h >>> 14) | 0));
  h = ((h + (h << 4)) | 0);
  return (h ^ ((h >>> 10) | 0));
});
var $d_sc_Hashing$ = new $TypeData().i($c_sc_Hashing$, "scala.collection.Hashing$", ({
  e5: 1
}));
var $n_sc_Hashing$;
function $m_sc_Hashing$() {
  if ((!$n_sc_Hashing$)) {
    $n_sc_Hashing$ = new $c_sc_Hashing$();
  }
  return $n_sc_Hashing$;
}
function $f_sc_IterableOnceOps__foreach__F1__V($thiz, f) {
  var it = $thiz.d();
  while (it.n()) {
    f.l(it.f());
  }
}
function $f_sc_IterableOnceOps__forall__F1__Z($thiz, p) {
  var res = true;
  var it = $thiz.d();
  while ((res && it.n())) {
    res = (!(!p.l(it.f())));
  }
  return res;
}
function $f_sc_IterableOnceOps__foldLeft__O__F2__O($thiz, z, op) {
  if ($is_sc_IndexedSeq($thiz)) {
    return $p_sc_IterableOnceOps__loop$1__F2__sc_IndexedSeq__I__I__O__O($thiz, op, $thiz, 0, $thiz.k(), z);
  } else {
    var result = z;
    var it = $thiz.d();
    while (it.n()) {
      result = op.ah(result, it.f());
    }
    return result;
  }
}
function $f_sc_IterableOnceOps__reduceLeft__F2__O($thiz, op) {
  if ($is_sc_IndexedSeq($thiz)) {
    if (($thiz.k() > 0)) {
      var z = $thiz.s(0);
      return $p_sc_IterableOnceOps__loop$1__F2__sc_IndexedSeq__I__I__O__O($thiz, op, $thiz, 1, $thiz.k(), z);
    }
  }
  if (($thiz.q() === 0)) {
    throw new $c_jl_UnsupportedOperationException("empty.reduceLeft");
  }
  var it = $thiz.d();
  if (it.n()) {
    var acc = it.f();
    while (it.n()) {
      acc = op.ah(acc, it.f());
    }
    return acc;
  } else {
    throw new $c_jl_UnsupportedOperationException("empty.reduceLeft");
  }
}
function $f_sc_IterableOnceOps__isEmpty__Z($thiz) {
  var x30 = $thiz.q();
  if ((x30 === (-1))) {
    return (!$thiz.d().n());
  }
  if ((x30 === 0)) {
    return true;
  }
  return false;
}
function $f_sc_IterableOnceOps__size__I($thiz) {
  if (($thiz.q() >= 0)) {
    return $thiz.q();
  } else {
    var it = $thiz.d();
    var len = 0;
    while (it.n()) {
      len = ((1 + len) | 0);
      it.f();
    }
    return len;
  }
}
function $f_sc_IterableOnceOps__copyToArray__O__I__I__I($thiz, dest, start, n) {
  var it = $thiz.d();
  var i = start;
  matchResult18: {
    var srclen;
    var x31 = $thiz.q();
    if ((x31 === (-1))) {
      var srclen = $m_jl_reflect_Array$().R(dest);
      break matchResult18;
    }
    var srclen = x31;
  }
  var destLen = $m_jl_reflect_Array$().R(dest);
  var limit = ((n < srclen) ? n : srclen);
  var capacity = ((start < 0) ? destLen : ((destLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var end = ((start + ((total < 0) ? 0 : total)) | 0);
  while (((i < end) && it.n())) {
    $m_sr_ScalaRunTime$().dx(dest, i, it.f());
    i = ((1 + i) | 0);
  }
  return ((i - start) | 0);
}
function $f_sc_IterableOnceOps__sum__s_math_Numeric__O($thiz, num) {
  var x32 = $thiz.q();
  if ((x32 === (-1))) {
    return $thiz.dQ(num.bY(0), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2, y$2) => num.cf(x$2, y$2))));
  }
  if ((x32 === 0)) {
    return num.bY(0);
  }
  return $thiz.ec(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2$1, y$2$1) => num.cf(x$2$1, y$2$1))));
}
function $f_sc_IterableOnceOps__minOption__s_math_Ordering__s_Option($thiz, ord) {
  var x35 = $thiz.q();
  if ((x35 === (-1))) {
    var it = $thiz.d();
    if (it.n()) {
      var acc = it.f();
      while (it.n()) {
        var x0 = acc;
        var x1 = it.f();
        acc = ord.c0(x0, x1);
      }
      return new $c_s_Some(acc);
    } else {
      return $m_s_None$();
    }
  }
  if ((x35 === 0)) {
    return $m_s_None$();
  }
  return new $c_s_Some($thiz.ec(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2, y$2) => ord.c0(x$2, y$2)))));
}
function $f_sc_IterableOnceOps__max__s_math_Ordering__O($thiz, ord) {
  var x36 = $thiz.q();
  if ((x36 === (-1))) {
    var it = $thiz.d();
    if (it.n()) {
      var acc = it.f();
      while (it.n()) {
        var x0 = acc;
        var x1 = it.f();
        acc = ord.bA(x0, x1);
      }
      return acc;
    } else {
      throw new $c_jl_UnsupportedOperationException("empty.max");
    }
  }
  if ((x36 === 0)) {
    throw new $c_jl_UnsupportedOperationException("empty.max");
  }
  return $thiz.ec(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2, y$2) => ord.bA(x$2, y$2))));
}
function $f_sc_IterableOnceOps__maxOption__s_math_Ordering__s_Option($thiz, ord) {
  var x37 = $thiz.q();
  if ((x37 === (-1))) {
    var it = $thiz.d();
    if (it.n()) {
      var acc = it.f();
      while (it.n()) {
        var x0 = acc;
        var x1 = it.f();
        acc = ord.bA(x0, x1);
      }
      return new $c_s_Some(acc);
    } else {
      return $m_s_None$();
    }
  }
  if ((x37 === 0)) {
    return $m_s_None$();
  }
  return new $c_s_Some($thiz.ec(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2, y$2) => ord.bA(x$2, y$2)))));
}
function $f_sc_IterableOnceOps__minByOption__F1__s_math_Ordering__s_Option($thiz, f, ord) {
  return (($thiz.q() === 0) ? $m_s_None$() : $thiz.dQ(new $c_sc_IterableOnceOps$Maximized("minBy", f, new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((x$2, y$2) => ord.bz(x$2, y$2)))), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((m$2, a$2) => m$2.mr(m$2, a$2)))).qz());
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.q() === 0) ? (("" + start) + end) : $thiz.e9($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).cK.v);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.cK;
  if ((start.length !== 0)) {
    jsb.v = (("" + jsb.v) + start);
  }
  var it = $thiz.d();
  if (it.n()) {
    var obj = it.f();
    jsb.v = (jsb.v + String(obj));
    while (it.n()) {
      if ((sep.length !== 0)) {
        jsb.v = (("" + jsb.v) + sep);
      }
      var obj$1 = it.f();
      jsb.v = (jsb.v + String(obj$1));
    }
  }
  if ((end.length !== 0)) {
    jsb.v = (("" + jsb.v) + end);
  }
  return b;
}
function $f_sc_IterableOnceOps__toArray__s_reflect_ClassTag__O($thiz, evidence$1) {
  if (($thiz.q() >= 0)) {
    var length = $thiz.q();
    var destination = evidence$1.c1(length);
    $thiz.bb(destination, 0, 2147483647);
    return destination;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    var elementClass = evidence$1.bB();
    capacity = 0;
    size = 0;
    var isCharArrayBuilder = (elementClass === $d_C.l());
    jsElems = [];
    var it = $thiz.d();
    while (it.n()) {
      var elem = it.f();
      var unboxedElem = (isCharArrayBuilder ? $uC(elem) : ((elem === null) ? $m_scm_ArrayBuilder$().ie(elementClass) : elem));
      jsElems.push(unboxedElem);
    }
    return $m_scm_ArrayBuilder$().jm(((elementClass === $d_V.l()) ? $d_jl_Void.l() : (((elementClass === $d_sr_Null$.l()) || (elementClass === $d_sr_Nothing$.l())) ? $d_O.l() : elementClass)), jsElems);
  }
}
function $f_sc_IterableOnceOps__reversed__sc_Iterable($thiz) {
  var xs = $m_sci_Nil$();
  var it = $thiz.d();
  while (it.n()) {
    xs = new $c_sci_$colon$colon(it.f(), xs);
  }
  return xs;
}
function $p_sc_IterableOnceOps__loop$1__F2__sc_IndexedSeq__I__I__O__O($thiz, op$1, seq$1, at, end, acc) {
  var acc$tailLocal1 = acc;
  var at$tailLocal1 = at;
  while (true) {
    if ((at$tailLocal1 === end)) {
      return acc$tailLocal1;
    } else {
      var at$tailLocal1$tmp1 = ((1 + at$tailLocal1) | 0);
      var acc$tailLocal1$tmp1 = op$1.ah(acc$tailLocal1, seq$1.s(at$tailLocal1));
      at$tailLocal1 = at$tailLocal1$tmp1;
      acc$tailLocal1 = acc$tailLocal1$tmp1;
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIteratorCell(head, tail) {
  this.lC = null;
  this.hp = null;
  this.lC = head;
  this.hp = tail;
}
$p = $c_sc_Iterator$ConcatIteratorCell.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$ConcatIteratorCell;
/** @constructor */
function $h_sc_Iterator$ConcatIteratorCell() {
}
$h_sc_Iterator$ConcatIteratorCell.prototype = $p;
$p.ps = (function() {
  return this.lC.b6().d();
});
var $d_sc_Iterator$ConcatIteratorCell = new $TypeData().i($c_sc_Iterator$ConcatIteratorCell, "scala.collection.Iterator$ConcatIteratorCell", ({
  el: 1
}));
/** @constructor */
function $c_sc_StringOps$() {
  this.lJ = null;
  $n_sc_StringOps$ = this;
  this.lJ = new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => this.lJ));
}
$p = $c_sc_StringOps$.prototype = new $h_O();
$p.constructor = $c_sc_StringOps$;
/** @constructor */
function $h_sc_StringOps$() {
}
$h_sc_StringOps$.prototype = $p;
$p.qv = (function(this$, prefix) {
  if ((!(!this$.startsWith(prefix)))) {
    var beginIndex = prefix.length;
    return this$.substring(beginIndex);
  } else {
    return this$;
  }
});
$p.qd = (function(this$, ch) {
  return (((((((ch - 97) | 0) >>> 0) <= 25) || ((((ch - 65) | 0) >>> 0) <= 25)) || ((((ch - 48) | 0) >>> 0) <= 9)) ? $cToS(ch) : ("\\" + $cToS(ch)));
});
$p.nm = (function(this$, separator) {
  return $f_T__split__T__I__AT(this$, this.qd(this$, separator), 0);
});
var $d_sc_StringOps$ = new $TypeData().i($c_sc_StringOps$, "scala.collection.StringOps$", ({
  ex: 1
}));
var $n_sc_StringOps$;
function $m_sc_StringOps$() {
  if ((!$n_sc_StringOps$)) {
    $n_sc_StringOps$ = new $c_sc_StringOps$();
  }
  return $n_sc_StringOps$;
}
function $p_sc_StringParsers$__step$1__I__T__I__I__Z__s_Option($thiz, len$2, from$2, i, agg, isPositive) {
  var agg$tailLocal2 = agg;
  var i$tailLocal2 = i;
  while (true) {
    if ((i$tailLocal2 === len$2)) {
      return ((!isPositive) ? new $c_s_Some(agg$tailLocal2) : ((agg$tailLocal2 === (-2147483648)) ? $m_s_None$() : new $c_s_Some(((-agg$tailLocal2) | 0))));
    } else if ((agg$tailLocal2 < (-214748364))) {
      return $m_s_None$();
    } else {
      var digit = $m_jl_Character$().kq(from$2.charCodeAt(i$tailLocal2), 10);
      if (((digit === (-1)) || ((((-214748364) ^ agg$tailLocal2) | (9 ^ digit)) === 0))) {
        return $m_s_None$();
      } else {
        var i$tailLocal2$tmp1 = ((1 + i$tailLocal2) | 0);
        var agg$tailLocal2$tmp1 = ((Math.imul(10, agg$tailLocal2) - digit) | 0);
        i$tailLocal2 = i$tailLocal2$tmp1;
        agg$tailLocal2 = agg$tailLocal2$tmp1;
      }
    }
  }
}
/** @constructor */
function $c_sc_StringParsers$() {
}
$p = $c_sc_StringParsers$.prototype = new $h_O();
$p.constructor = $c_sc_StringParsers$;
/** @constructor */
function $h_sc_StringParsers$() {
}
$h_sc_StringParsers$.prototype = $p;
$p.pX = (function(from) {
  var len = from.length;
  if ((len === 0)) {
    return $m_s_None$();
  } else {
    var first = from.charCodeAt(0);
    var v = $m_jl_Character$().kq(first, 10);
    return ((len === 1) ? ((v > (-1)) ? new $c_s_Some(v) : $m_s_None$()) : ((v > (-1)) ? $p_sc_StringParsers$__step$1__I__T__I__I__Z__s_Option(this, len, from, 1, ((-v) | 0), true) : ((first === 43) ? $p_sc_StringParsers$__step$1__I__T__I__I__Z__s_Option(this, len, from, 1, 0, true) : ((first === 45) ? $p_sc_StringParsers$__step$1__I__T__I__I__Z__s_Option(this, len, from, 1, 0, false) : $m_s_None$()))));
  }
});
var $d_sc_StringParsers$ = new $TypeData().i($c_sc_StringParsers$, "scala.collection.StringParsers$", ({
  ey: 1
}));
var $n_sc_StringParsers$;
function $m_sc_StringParsers$() {
  if ((!$n_sc_StringParsers$)) {
    $n_sc_StringParsers$ = new $c_sc_StringParsers$();
  }
  return $n_sc_StringParsers$;
}
/** @constructor */
function $c_scg_CommonErrors$() {
}
$p = $c_scg_CommonErrors$.prototype = new $h_O();
$p.constructor = $c_scg_CommonErrors$;
/** @constructor */
function $h_scg_CommonErrors$() {
}
$h_scg_CommonErrors$.prototype = $p;
$p.fv = (function(index, max) {
  return $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (((index + " is out of bounds (min 0, max ") + max) + ")"));
});
var $d_scg_CommonErrors$ = new $TypeData().i($c_scg_CommonErrors$, "scala.collection.generic.CommonErrors$", ({
  eD: 1
}));
var $n_scg_CommonErrors$;
function $m_scg_CommonErrors$() {
  if ((!$n_scg_CommonErrors$)) {
    $n_scg_CommonErrors$ = new $c_scg_CommonErrors$();
  }
  return $n_scg_CommonErrors$;
}
/** @constructor */
function $c_sci_IndexedSeqDefaults$() {
  this.lN = 0;
  $n_sci_IndexedSeqDefaults$ = this;
  try {
    $m_sc_StringOps$();
    var $x_1 = $m_jl_Integer$().kG($m_jl_System$SystemProperties$().kB("scala.collection.immutable.IndexedSeq.defaultApplyPreferredMaxLength", "64"), 10, 214748364);
  } catch (e) {
    if (false) {
      var $x_1 = 64;
    } else {
      var $x_1;
      throw e;
    }
  }
  this.lN = $x_1;
}
$p = $c_sci_IndexedSeqDefaults$.prototype = new $h_O();
$p.constructor = $c_sci_IndexedSeqDefaults$;
/** @constructor */
function $h_sci_IndexedSeqDefaults$() {
}
$h_sci_IndexedSeqDefaults$.prototype = $p;
var $d_sci_IndexedSeqDefaults$ = new $TypeData().i($c_sci_IndexedSeqDefaults$, "scala.collection.immutable.IndexedSeqDefaults$", ({
  eL: 1
}));
var $n_sci_IndexedSeqDefaults$;
function $m_sci_IndexedSeqDefaults$() {
  if ((!$n_sci_IndexedSeqDefaults$)) {
    $n_sci_IndexedSeqDefaults$ = new $c_sci_IndexedSeqDefaults$();
  }
  return $n_sci_IndexedSeqDefaults$;
}
/** @constructor */
function $c_sci_LazyList$EmptyMarker$() {
}
$p = $c_sci_LazyList$EmptyMarker$.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$EmptyMarker$;
/** @constructor */
function $h_sci_LazyList$EmptyMarker$() {
}
$h_sci_LazyList$EmptyMarker$.prototype = $p;
var $d_sci_LazyList$EmptyMarker$ = new $TypeData().i($c_sci_LazyList$EmptyMarker$, "scala.collection.immutable.LazyList$EmptyMarker$", ({
  eO: 1
}));
var $n_sci_LazyList$EmptyMarker$;
function $m_sci_LazyList$EmptyMarker$() {
  if ((!$n_sci_LazyList$EmptyMarker$)) {
    $n_sci_LazyList$EmptyMarker$ = new $c_sci_LazyList$EmptyMarker$();
  }
  return $n_sci_LazyList$EmptyMarker$;
}
/** @constructor */
function $c_sci_LazyList$LazyBuilder$DeferredState() {
  this.jP = null;
}
$p = $c_sci_LazyList$LazyBuilder$DeferredState.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$LazyBuilder$DeferredState;
/** @constructor */
function $h_sci_LazyList$LazyBuilder$DeferredState() {
}
$h_sci_LazyList$LazyBuilder$DeferredState.prototype = $p;
$p.kt = (function() {
  var state = this.jP;
  if ((state === null)) {
    throw new $c_jl_IllegalStateException("uninitialized");
  }
  return state.b6();
});
$p.kE = (function(state) {
  if ((this.jP !== null)) {
    throw new $c_jl_IllegalStateException("already initialized");
  }
  this.jP = state;
});
var $d_sci_LazyList$LazyBuilder$DeferredState = new $TypeData().i($c_sci_LazyList$LazyBuilder$DeferredState, "scala.collection.immutable.LazyList$LazyBuilder$DeferredState", ({
  eQ: 1
}));
/** @constructor */
function $c_sci_LazyList$MidEvaluation$() {
}
$p = $c_sci_LazyList$MidEvaluation$.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$MidEvaluation$;
/** @constructor */
function $h_sci_LazyList$MidEvaluation$() {
}
$h_sci_LazyList$MidEvaluation$.prototype = $p;
var $d_sci_LazyList$MidEvaluation$ = new $TypeData().i($c_sci_LazyList$MidEvaluation$, "scala.collection.immutable.LazyList$MidEvaluation$", ({
  eS: 1
}));
var $n_sci_LazyList$MidEvaluation$;
function $m_sci_LazyList$MidEvaluation$() {
  if ((!$n_sci_LazyList$MidEvaluation$)) {
    $n_sci_LazyList$MidEvaluation$ = new $c_sci_LazyList$MidEvaluation$();
  }
  return $n_sci_LazyList$MidEvaluation$;
}
/** @constructor */
function $c_sci_MapNode$() {
  this.lQ = null;
  $n_sci_MapNode$ = this;
  $m_s_reflect_ManifestFactory$IntManifest$();
  this.lQ = new $c_sci_BitmapIndexedMapNode(0, 0, new $ac_O(0), new $ac_I(0), 0, 0);
}
$p = $c_sci_MapNode$.prototype = new $h_O();
$p.constructor = $c_sci_MapNode$;
/** @constructor */
function $h_sci_MapNode$() {
}
$h_sci_MapNode$.prototype = $p;
var $d_sci_MapNode$ = new $TypeData().i($c_sci_MapNode$, "scala.collection.immutable.MapNode$", ({
  f8: 1
}));
var $n_sci_MapNode$;
function $m_sci_MapNode$() {
  if ((!$n_sci_MapNode$)) {
    $n_sci_MapNode$ = new $c_sci_MapNode$();
  }
  return $n_sci_MapNode$;
}
function $p_sci_Node__arrayIndexOutOfBounds__O__I__jl_ArrayIndexOutOfBoundsException($thiz, as, ix) {
  return $ct_jl_ArrayIndexOutOfBoundsException__T__(new $c_jl_ArrayIndexOutOfBoundsException(), ((ix + " is out of bounds (min 0, max ") + (($m_jl_reflect_Array$().R(as) - 1) | 0)));
}
/** @constructor */
function $c_sci_Node() {
}
$p = $c_sci_Node.prototype = new $h_O();
$p.constructor = $c_sci_Node;
/** @constructor */
function $h_sci_Node() {
}
$h_sci_Node.prototype = $p;
$p.kP = (function(as, ix) {
  if ((ix < 0)) {
    throw $p_sci_Node__arrayIndexOutOfBounds__O__I__jl_ArrayIndexOutOfBoundsException(this, as, ix);
  }
  if ((ix > ((as.a.length - 1) | 0))) {
    throw $p_sci_Node__arrayIndexOutOfBounds__O__I__jl_ArrayIndexOutOfBoundsException(this, as, ix);
  }
  var result = new $ac_I(((as.a.length - 1) | 0));
  as.r(0, result, 0, ix);
  var srcPos = ((1 + ix) | 0);
  var length = ((((as.a.length - ix) | 0) - 1) | 0);
  as.r(srcPos, result, ix, length);
  return result;
});
$p.mY = (function(as, ix, elem) {
  if ((ix < 0)) {
    throw $p_sci_Node__arrayIndexOutOfBounds__O__I__jl_ArrayIndexOutOfBoundsException(this, as, ix);
  }
  if ((ix > as.a.length)) {
    throw $p_sci_Node__arrayIndexOutOfBounds__O__I__jl_ArrayIndexOutOfBoundsException(this, as, ix);
  }
  var result = new $ac_I(((1 + as.a.length) | 0));
  as.r(0, result, 0, ix);
  result.a[ix] = elem;
  var destPos = ((1 + ix) | 0);
  var length = ((as.a.length - ix) | 0);
  as.r(ix, result, destPos, length);
  return result;
});
var $d_sci_Node = new $TypeData().i(0, "scala.collection.immutable.Node", ({
  aY: 1
}));
/** @constructor */
function $c_sci_Node$() {
  this.hy = 0;
  this.hy = 7;
}
$p = $c_sci_Node$.prototype = new $h_O();
$p.constructor = $c_sci_Node$;
/** @constructor */
function $h_sci_Node$() {
}
$h_sci_Node$.prototype = $p;
$p.dR = (function(hash, shift) {
  return (31 & ((hash >>> shift) | 0));
});
$p.dy = (function(mask) {
  return (1 << mask);
});
$p.pt = (function(bitmap, bitpos) {
  return $m_jl_Integer$().cb((bitmap & ((bitpos - 1) | 0)));
});
$p.cS = (function(bitmap, mask, bitpos) {
  return ((bitmap === (-1)) ? mask : this.pt(bitmap, bitpos));
});
var $d_sci_Node$ = new $TypeData().i($c_sci_Node$, "scala.collection.immutable.Node$", ({
  fc: 1
}));
var $n_sci_Node$;
function $m_sci_Node$() {
  if ((!$n_sci_Node$)) {
    $n_sci_Node$ = new $c_sci_Node$();
  }
  return $n_sci_Node$;
}
function $p_sci_NumericRange$__bigDecimalCheckUnderflow__O__O__O__s_math_Integral__V($thiz, start, end, step, num) {
  if ((!$m_sr_BoxesRunTime$().o(num.dC(num.cf(start, step), start), step))) {
    $p_sci_NumericRange$__FAIL$1__O__O__V($thiz, start, step);
  }
  if ((!$m_sr_BoxesRunTime$().o(num.dC(end, num.dC(end, step)), step))) {
    $p_sci_NumericRange$__FAIL$1__O__O__V($thiz, end, step);
  }
}
function $p_sci_NumericRange$__FAIL$1__O__O__V($thiz, boundary, step) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((((false ? ("Precision " + boundary.qL().qK()) : "Precision") + " inadequate to represent steps of size ") + String(step)) + " near ") + String(boundary)));
}
function $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O($thiz, num$1, limit$1, t) {
  if ($f_s_math_Ordering__gt__O__O__Z(num$1, t, limit$1)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "More than Int.MaxValue elements.");
  } else {
    return t;
  }
}
/** @constructor */
function $c_sci_NumericRange$() {
  this.nP = null;
  $n_sci_NumericRange$ = this;
  this.nP = $m_sci_Map$().jd($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [$ct_T2__O__O__(new $c_T2(), $m_s_math_Numeric$IntIsIntegral$(), ($m_s_math_Ordering$(), $m_s_math_Ordering$Int$())), $ct_T2__O__O__(new $c_T2(), $m_s_math_Numeric$ShortIsIntegral$(), ($m_s_math_Ordering$(), $m_s_math_Ordering$Short$())), $ct_T2__O__O__(new $c_T2(), $m_s_math_Numeric$ByteIsIntegral$(), ($m_s_math_Ordering$(), $m_s_math_Ordering$Byte$())), $ct_T2__O__O__(new $c_T2(), $m_s_math_Numeric$CharIsIntegral$(), ($m_s_math_Ordering$(), $m_s_math_Ordering$Char$())), $ct_T2__O__O__(new $c_T2(), $m_s_math_Numeric$LongIsIntegral$(), ($m_s_math_Ordering$(), $m_s_math_Ordering$Long$()))]));
}
$p = $c_sci_NumericRange$.prototype = new $h_O();
$p.constructor = $c_sci_NumericRange$;
/** @constructor */
function $h_sci_NumericRange$() {
}
$h_sci_NumericRange$.prototype = $p;
$p.oW = (function(start, end, step, isInclusive, num) {
  var zero = num.bY(0);
  var upward = $f_s_math_Ordering__lt__O__O__Z(num, start, end);
  var posStep = $f_s_math_Ordering__gt__O__O__Z(num, step, zero);
  if ($m_sr_BoxesRunTime$().o(step, zero)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "step cannot be 0.");
  } else if ($m_sr_BoxesRunTime$().o(start, end)) {
    return (isInclusive | 0);
  } else if ((upward !== posStep)) {
    return 0;
  } else {
    var startint = num.eT(start);
    if ($m_sr_BoxesRunTime$().o(start, num.bY(startint))) {
      var endint = num.eT(end);
      if ($m_sr_BoxesRunTime$().o(end, num.bY(endint))) {
        var stepint = num.eT(step);
        if ($m_sr_BoxesRunTime$().o(step, num.bY(stepint))) {
          if (isInclusive) {
            var isEmpty = ((stepint >= 0) ? (startint > endint) : (startint < endint));
            if ((stepint === 0)) {
              throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "step cannot be 0.");
            }
            var stepSign = (stepint >> 31);
            var gap = (((((endint - startint) | 0) ^ stepSign) - stepSign) | 0);
            var absStep = (((stepint ^ stepSign) - stepSign) | 0);
            var div = (((gap >>> 0) / ($checkIntDivisor(absStep) >>> 0)) | 0);
            var scala$collection$immutable$Range$$numRangeElements = ((1 + div) | 0);
            if (isEmpty) {
              return 0;
            } else {
              if ((scala$collection$immutable$Range$$numRangeElements <= 0)) {
                $m_sci_Range$().nd(startint, endint, stepint, true);
              }
              return scala$collection$immutable$Range$$numRangeElements;
            }
          } else {
            var isEmpty$1 = ((stepint >= 0) ? (startint >= endint) : (startint <= endint));
            if ((stepint === 0)) {
              throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "step cannot be 0.");
            }
            var stepSign$1 = (stepint >> 31);
            var gap$1 = (((((endint - startint) | 0) ^ stepSign$1) - stepSign$1) | 0);
            var absStep$1 = (((stepint ^ stepSign$1) - stepSign$1) | 0);
            var div$1 = (((gap$1 >>> 0) / ($checkIntDivisor(absStep$1) >>> 0)) | 0);
            var scala$collection$immutable$Range$$numRangeElements$1 = ((Math.imul(absStep$1, div$1) !== gap$1) ? ((1 + div$1) | 0) : div$1);
            if (isEmpty$1) {
              return 0;
            } else {
              if ((scala$collection$immutable$Range$$numRangeElements$1 <= 0)) {
                $m_sci_Range$().nd(startint, endint, stepint, false);
              }
              return scala$collection$immutable$Range$$numRangeElements$1;
            }
          }
        }
      }
    }
    if ($is_s_math_Numeric$BigDecimalAsIfIntegral(num)) {
      $p_sci_NumericRange$__bigDecimalCheckUnderflow__O__O__O__s_math_Integral__V(this, start, end, step, num);
    }
    var one = num.bY(1);
    var limit = num.bY(2147483647);
    var startside = num.h2(start);
    var endside = num.h2(end);
    if ($f_s_math_Ordering__gteq__O__O__Z(num, num.eS(startside, endside), zero)) {
      var diff = num.dC(end, start);
      var quotient = $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O(this, num, limit, num.fw(diff, step));
      var remainder = num.dC(diff, num.eS(quotient, step));
      var $x_1 = (((!isInclusive) && $m_sr_BoxesRunTime$().o(zero, remainder)) ? quotient : $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O(this, num, limit, num.cf(quotient, one)));
    } else {
      var negone = num.bY((-1));
      var startlim = (posStep ? negone : one);
      var startdiff = (((posStep && $f_s_math_Ordering__lt__O__O__Z(num, startlim, start)) || ((!posStep) && $f_s_math_Ordering__gt__O__O__Z(num, startlim, start))) ? start : num.dC(startlim, start));
      var startq = $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O(this, num, limit, num.fw(startdiff, step));
      var waypointA = ($m_sr_BoxesRunTime$().o(startq, zero) ? start : num.cf(start, num.eS(startq, step)));
      var waypointB = num.cf(waypointA, step);
      if (($f_s_math_Ordering__lt__O__O__Z(num, waypointB, end) !== upward)) {
        var $x_2 = ((isInclusive && $m_sr_BoxesRunTime$().o(waypointB, end)) ? num.cf(startq, num.bY(2)) : num.cf(startq, one));
      } else {
        var enddiff = num.dC(end, waypointB);
        var endq = $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O(this, num, limit, num.fw(enddiff, step));
        var last = ($m_sr_BoxesRunTime$().o(endq, zero) ? waypointB : num.cf(waypointB, num.eS(endq, step)));
        var $x_2 = num.cf(startq, num.cf(endq, (((!isInclusive) && $m_sr_BoxesRunTime$().o(last, end)) ? one : num.bY(2))));
      }
      var $x_1 = $p_sci_NumericRange$__check$1__s_math_Integral__O__O__O(this, num, limit, $x_2);
    }
    return num.eT($x_1);
  }
});
var $d_sci_NumericRange$ = new $TypeData().i($c_sci_NumericRange$, "scala.collection.immutable.NumericRange$", ({
  fd: 1
}));
var $n_sci_NumericRange$;
function $m_sci_NumericRange$() {
  if ((!$n_sci_NumericRange$)) {
    $n_sci_NumericRange$ = new $c_sci_NumericRange$();
  }
  return $n_sci_NumericRange$;
}
/** @constructor */
function $c_sci_VectorStatics$() {
  this.k1 = null;
  this.ar = null;
  this.bN = null;
  this.dM = null;
  this.hC = null;
  this.k2 = null;
  $n_sci_VectorStatics$ = this;
  this.k1 = new $ac_O(0);
  this.ar = new ($d_O.r().r().C)(0);
  this.bN = new ($d_O.r().r().r().C)(0);
  this.dM = new ($d_O.r().r().r().r().C)(0);
  this.hC = new ($d_O.r().r().r().r().r().C)(0);
  this.k2 = new ($d_O.r().r().r().r().r().r().C)(0);
}
$p = $c_sci_VectorStatics$.prototype = new $h_O();
$p.constructor = $c_sci_VectorStatics$;
/** @constructor */
function $h_sci_VectorStatics$() {
}
$h_sci_VectorStatics$.prototype = $p;
$p.gY = (function(a, elem) {
  var alen = a.a.length;
  var ac = new $ac_O(((1 + alen) | 0));
  a.r(0, ac, 0, alen);
  ac.a[alen] = elem;
  return ac;
});
$p.F = (function(a, elem) {
  var ac = $m_ju_Arrays$().ab(a, ((1 + a.a.length) | 0));
  ac.a[((ac.a.length - 1) | 0)] = elem;
  return ac;
});
$p.gZ = (function(elem, a) {
  var ac = new $ac_O(((1 + a.a.length) | 0));
  var length = a.a.length;
  a.r(0, ac, 1, length);
  ac.a[0] = elem;
  return ac;
});
$p.z = (function(elem, a) {
  var ac = $objectGetClass(a).P.Q().P.U(((1 + a.a.length) | 0));
  var length$1 = a.a.length;
  a.r(0, ac, 1, length$1);
  ac.a[0] = elem;
  return ac;
});
$p.jb = (function(level, a, f) {
  var i = 0;
  var len = a.a.length;
  if ((level === 0)) {
    while ((i < len)) {
      f.l(a.a[i]);
      i = ((1 + i) | 0);
    }
  } else {
    var l = ((level - 1) | 0);
    while ((i < len)) {
      this.jb(l, a.a[i], f);
      i = ((1 + i) | 0);
    }
  }
});
$p.dB = (function(a, f) {
  var i = 0;
  while ((i < a.a.length)) {
    var v1 = a.a[i];
    var v2 = f.l(v1);
    if ((!Object.is(v1, v2))) {
      return this.pG(a, f, i, v2);
    }
    i = ((1 + i) | 0);
  }
  return a;
});
$p.pG = (function(a, f, at, v2) {
  var ac = new $ac_O(a.a.length);
  if ((at > 0)) {
    a.r(0, ac, 0, at);
  }
  ac.a[at] = v2;
  var i = ((1 + at) | 0);
  while ((i < a.a.length)) {
    ac.a[i] = f.l(a.a[i]);
    i = ((1 + i) | 0);
  }
  return ac;
});
$p.aP = (function(n, a, f) {
  if ((n === 1)) {
    return this.dB(a, f);
  } else {
    var i = 0;
    while ((i < a.a.length)) {
      var v1 = a.a[i];
      var v2 = this.aP(((n - 1) | 0), v1, f);
      if ((v1 !== v2)) {
        return this.pH(n, a, f, i, v2);
      }
      i = ((1 + i) | 0);
    }
    return a;
  }
});
$p.pH = (function(n, a, f, at, v2) {
  var ac = $objectGetClass(a).P.Q().P.U(a.a.length);
  if ((at > 0)) {
    a.r(0, ac, 0, at);
  }
  ac.a[at] = v2;
  var i = ((1 + at) | 0);
  while ((i < a.a.length)) {
    ac.a[i] = this.aP(((n - 1) | 0), a.a[i], f);
    i = ((1 + i) | 0);
  }
  return ac;
});
$p.gX = (function(suffix1, xs) {
  if ($is_sci_Iterable(xs)) {
    if ((xs.kW(((32 - suffix1.a.length) | 0)) <= 0)) {
      var x43 = xs.an();
      if ((x43 === 0)) {
        return null;
      }
      if ((x43 === 1)) {
        return this.F(suffix1, xs.w());
      }
      var suffix1b = $m_ju_Arrays$().ab(suffix1, ((suffix1.a.length + x43) | 0));
      xs.bb(suffix1b, suffix1.a.length, 2147483647);
      return suffix1b;
    } else {
      return null;
    }
  } else {
    var s$2 = xs.q();
    if (((s$2 > 0) && (s$2 <= ((32 - suffix1.a.length) | 0)))) {
      var suffix1b$2 = $m_ju_Arrays$().ab(suffix1, ((suffix1.a.length + s$2) | 0));
      xs.d().bb(suffix1b$2, suffix1.a.length, 2147483647);
      return suffix1b$2;
    } else {
      return null;
    }
  }
});
var $d_sci_VectorStatics$ = new $TypeData().i($c_sci_VectorStatics$, "scala.collection.immutable.VectorStatics$", ({
  ft: 1
}));
var $n_sci_VectorStatics$;
function $m_sci_VectorStatics$() {
  if ((!$n_sci_VectorStatics$)) {
    $n_sci_VectorStatics$ = new $c_sci_VectorStatics$();
  }
  return $n_sci_VectorStatics$;
}
/** @constructor */
function $c_scm_ArrayBuilder$() {
}
$p = $c_scm_ArrayBuilder$.prototype = new $h_O();
$p.constructor = $c_scm_ArrayBuilder$;
/** @constructor */
function $h_scm_ArrayBuilder$() {
}
$h_scm_ArrayBuilder$.prototype = $p;
$p.ie = (function(runtimeClass) {
  return ((runtimeClass === $d_B.l()) ? 0 : ((runtimeClass === $d_S.l()) ? 0 : ((runtimeClass === $d_C.l()) ? 0 : ((runtimeClass === $d_I.l()) ? 0 : ((runtimeClass === $d_J.l()) ? $bL(0, 0) : ((runtimeClass === $d_F.l()) ? 0.0 : ((runtimeClass === $d_D.l()) ? 0.0 : ((runtimeClass === $d_Z.l()) ? false : ((runtimeClass === $d_V.l()) ? (void 0) : null)))))))));
});
$p.jm = (function(runtimeClass, a) {
  var len = (a.length | 0);
  if ((runtimeClass === $d_C.l())) {
    var result = new $ac_C(len);
    var i = 0;
    while ((i !== len)) {
      result.a[i] = (65535 & (a[i] | 0));
      i = ((1 + i) | 0);
    }
    return result;
  } else {
    var result$2 = runtimeClass.P.U(len);
    var i$2 = 0;
    while ((i$2 !== len)) {
      $m_sr_ScalaRunTime$().dx(result$2, i$2, a[i$2]);
      i$2 = ((1 + i$2) | 0);
    }
    return result$2;
  }
});
var $d_scm_ArrayBuilder$ = new $TypeData().i($c_scm_ArrayBuilder$, "scala.collection.mutable.ArrayBuilder$", ({
  fz: 1
}));
var $n_scm_ArrayBuilder$;
function $m_scm_ArrayBuilder$() {
  if ((!$n_scm_ArrayBuilder$)) {
    $n_scm_ArrayBuilder$ = new $c_scm_ArrayBuilder$();
  }
  return $n_scm_ArrayBuilder$;
}
/** @constructor */
function $c_scm_HashMap$Node(_key, _hash, _value, _next) {
  this.fd = null;
  this.e6 = 0;
  this.dp = null;
  this.bn = null;
  this.fd = _key;
  this.e6 = _hash;
  this.dp = _value;
  this.bn = _next;
}
$p = $c_scm_HashMap$Node.prototype = new $h_O();
$p.constructor = $c_scm_HashMap$Node;
/** @constructor */
function $h_scm_HashMap$Node() {
}
$h_scm_HashMap$Node.prototype = $p;
$p.kv = (function(k, h) {
  var \u03b4this$tailLocal1 = this;
  while (true) {
    if (((h === \u03b4this$tailLocal1.e6) && $m_sr_BoxesRunTime$().o(k, \u03b4this$tailLocal1.fd))) {
      return \u03b4this$tailLocal1;
    } else if (((\u03b4this$tailLocal1.bn === null) || (\u03b4this$tailLocal1.e6 > h))) {
      return null;
    } else {
      \u03b4this$tailLocal1 = \u03b4this$tailLocal1.bn;
    }
  }
});
$p.dz = (function(f) {
  var \u03b4this$tailLocal3 = this;
  while (true) {
    f.ah(\u03b4this$tailLocal3.fd, \u03b4this$tailLocal3.dp);
    if ((\u03b4this$tailLocal3.bn !== null)) {
      \u03b4this$tailLocal3 = \u03b4this$tailLocal3.bn;
    } else {
      return (void 0);
    }
  }
});
$p.t = (function() {
  return ((((((("Node(" + String(this.fd)) + ", ") + String(this.dp)) + ", ") + this.e6) + ") -> ") + this.bn);
});
var $d_scm_HashMap$Node = new $TypeData().i($c_scm_HashMap$Node, "scala.collection.mutable.HashMap$Node", ({
  fN: 1
}));
/** @constructor */
function $c_scm_MutationTracker$() {
}
$p = $c_scm_MutationTracker$.prototype = new $h_O();
$p.constructor = $c_scm_MutationTracker$;
/** @constructor */
function $h_scm_MutationTracker$() {
}
$h_scm_MutationTracker$.prototype = $p;
$p.kn = (function(expectedCount, actualCount, message) {
  if ((actualCount !== expectedCount)) {
    throw new $c_ju_ConcurrentModificationException(message);
  }
});
var $d_scm_MutationTracker$ = new $TypeData().i($c_scm_MutationTracker$, "scala.collection.mutable.MutationTracker$", ({
  fU: 1
}));
var $n_scm_MutationTracker$;
function $m_scm_MutationTracker$() {
  if ((!$n_scm_MutationTracker$)) {
    $n_scm_MutationTracker$ = new $c_scm_MutationTracker$();
  }
  return $n_scm_MutationTracker$;
}
function $p_scm_RedBlackTree$__getNode__scm_RedBlackTree$Node__O__s_math_Ordering__scm_RedBlackTree$Node($thiz, node, key, ord) {
  var node$tailLocal1 = node;
  while (true) {
    if ((node$tailLocal1 === null)) {
      return null;
    } else {
      var cmp = ord.B(key, node$tailLocal1.fe);
      if ((cmp < 0)) {
        node$tailLocal1 = node$tailLocal1.bo;
      } else if ((cmp > 0)) {
        node$tailLocal1 = node$tailLocal1.bp;
      } else {
        return node$tailLocal1;
      }
    }
  }
}
function $p_scm_RedBlackTree$__fixAfterInsert__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, node) {
  var z = node;
  while ($thiz.kF(z.y)) {
    var $x_1 = z.y;
    var x$proxy14 = z.y;
    if ((x$proxy14 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    var x$proxy15 = x$proxy14.y;
    if ((x$proxy15 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    if (($x_1 === x$proxy15.bo)) {
      var x$proxy17 = z.y;
      if ((x$proxy17 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      var x$proxy18 = x$proxy17.y;
      if ((x$proxy18 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      var y = x$proxy18.bp;
      if ($thiz.kF(y)) {
        var x$proxy19 = z.y;
        if ((x$proxy19 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy19.cJ = false;
        if ((y === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        y.cJ = false;
        var x$proxy20 = z.y;
        if ((x$proxy20 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy21 = x$proxy20.y;
        if ((x$proxy21 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy21.cJ = true;
        var x$proxy22 = z.y;
        if ((x$proxy22 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy23 = x$proxy22.y;
        if ((x$proxy23 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        z = x$proxy23;
      } else {
        var $x_2 = z;
        var x$proxy24 = z.y;
        if ((x$proxy24 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        if (($x_2 === x$proxy24.bp)) {
          var x$proxy26 = z.y;
          if ((x$proxy26 === null)) {
            $m_sr_Scala3RunTime$().A();
          }
          z = x$proxy26;
          $p_scm_RedBlackTree$__rotateLeft__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, z);
        }
        var x$proxy27 = z.y;
        if ((x$proxy27 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy27.cJ = false;
        var x$proxy28 = z.y;
        if ((x$proxy28 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy29 = x$proxy28.y;
        if ((x$proxy29 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy29.cJ = true;
        var x$proxy30 = z.y;
        if ((x$proxy30 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy31 = x$proxy30.y;
        if ((x$proxy31 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        $p_scm_RedBlackTree$__rotateRight__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, x$proxy31);
      }
    } else {
      var x$proxy32 = z.y;
      if ((x$proxy32 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      var x$proxy33 = x$proxy32.y;
      if ((x$proxy33 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      var y$2 = x$proxy33.bo;
      if ($thiz.kF(y$2)) {
        var x$proxy34 = z.y;
        if ((x$proxy34 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy34.cJ = false;
        if ((y$2 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        y$2.cJ = false;
        var x$proxy35 = z.y;
        if ((x$proxy35 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy36 = x$proxy35.y;
        if ((x$proxy36 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy36.cJ = true;
        var x$proxy37 = z.y;
        if ((x$proxy37 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy38 = x$proxy37.y;
        if ((x$proxy38 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        z = x$proxy38;
      } else {
        var $x_3 = z;
        var x$proxy39 = z.y;
        if ((x$proxy39 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        if (($x_3 === x$proxy39.bo)) {
          var x$proxy41 = z.y;
          if ((x$proxy41 === null)) {
            $m_sr_Scala3RunTime$().A();
          }
          z = x$proxy41;
          $p_scm_RedBlackTree$__rotateRight__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, z);
        }
        var x$proxy42 = z.y;
        if ((x$proxy42 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy42.cJ = false;
        var x$proxy43 = z.y;
        if ((x$proxy43 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy44 = x$proxy43.y;
        if ((x$proxy44 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy44.cJ = true;
        var x$proxy45 = z.y;
        if ((x$proxy45 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var x$proxy46 = x$proxy45.y;
        if ((x$proxy46 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        $p_scm_RedBlackTree$__rotateLeft__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, x$proxy46);
      }
    }
  }
  var x$proxy47 = tree.dO;
  if ((x$proxy47 === null)) {
    $m_sr_Scala3RunTime$().A();
  }
  x$proxy47.cJ = false;
}
function $p_scm_RedBlackTree$__rotateLeft__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, x) {
  if ((x !== null)) {
    var x$proxy113 = x.bp;
    if ((x$proxy113 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    x.bp = x$proxy113.bo;
    if ((x$proxy113.bo !== null)) {
      x$proxy113.bo.y = x;
    }
    x$proxy113.y = x.y;
    if ((x.y === null)) {
      tree.dO = x$proxy113;
    } else {
      var x$proxy117 = x.y;
      if ((x$proxy117 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      if ((x === x$proxy117.bo)) {
        x.y.bo = x$proxy113;
      } else {
        x.y.bp = x$proxy113;
      }
    }
    x$proxy113.bo = x;
    x.y = x$proxy113;
  }
}
function $p_scm_RedBlackTree$__rotateRight__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V($thiz, tree, x) {
  if ((x !== null)) {
    var x$proxy118 = x.bo;
    if ((x$proxy118 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    x.bo = x$proxy118.bp;
    if ((x$proxy118.bp !== null)) {
      x$proxy118.bp.y = x;
    }
    x$proxy118.y = x.y;
    if ((x.y === null)) {
      tree.dO = x$proxy118;
    } else if ((x === x.y.bp)) {
      x.y.bp = x$proxy118;
    } else {
      x.y.bo = x$proxy118;
    }
    x$proxy118.bp = x;
    x.y = x$proxy118;
  }
}
function $p_scm_RedBlackTree$__g$2__F2__scm_RedBlackTree$Node__V($thiz, f$2, node) {
  var node$tailLocal6 = node;
  while (true) {
    var l = node$tailLocal6.bo;
    if ((l !== null)) {
      $p_scm_RedBlackTree$__g$2__F2__scm_RedBlackTree$Node__V($thiz, f$2, l);
    }
    f$2.ah(node$tailLocal6.fe, node$tailLocal6.gV);
    var r = node$tailLocal6.bp;
    if ((r !== null)) {
      node$tailLocal6 = r;
    } else {
      return (void 0);
    }
  }
}
/** @constructor */
function $c_scm_RedBlackTree$() {
}
$p = $c_scm_RedBlackTree$.prototype = new $h_O();
$p.constructor = $c_scm_RedBlackTree$;
/** @constructor */
function $h_scm_RedBlackTree$() {
}
$h_scm_RedBlackTree$.prototype = $p;
$p.kF = (function(node) {
  return ((node !== null) && node.cJ);
});
$p.px = (function(tree) {
  return (tree.dO === null);
});
$p.pn = (function(tree, key, evidence$1) {
  var x1 = $p_scm_RedBlackTree$__getNode__scm_RedBlackTree$Node__O__s_math_Ordering__scm_RedBlackTree$Node(this, tree.dO, key, evidence$1);
  if ((x1 === null)) {
    return $m_s_None$();
  }
  return new $c_s_Some(x1.gV);
});
$p.qh = (function(node) {
  return ((node === null) ? null : this.n2(node));
});
$p.n2 = (function(node) {
  var node$tailLocal2 = node;
  while (true) {
    if ((node$tailLocal2.bo === null)) {
      return node$tailLocal2;
    } else {
      node$tailLocal2 = node$tailLocal2.bo;
    }
  }
});
$p.qi = (function(node, key, ord) {
  if ((node === null)) {
    return null;
  } else {
    var y = null;
    var x = node;
    var cmp = 1;
    while (((x !== null) && (cmp !== 0))) {
      y = x;
      cmp = ord.B(key, x.fe);
      x = ((cmp < 0) ? x.bo : x.bp);
    }
    return ((cmp <= 0) ? y : this.nf(y));
  }
});
$p.pw = (function(tree, key, value, ord) {
  var y = null;
  var x = tree.dO;
  var cmp = 1;
  while (((x !== null) && (cmp !== 0))) {
    y = x;
    cmp = ord.B(key, x.fe);
    x = ((cmp < 0) ? x.bo : x.bp);
  }
  if ((cmp === 0)) {
    var x$proxy12 = y;
    if ((x$proxy12 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    x$proxy12.gV = value;
  } else {
    var z = new $c_scm_RedBlackTree$Node(key, value, true, null, null, y);
    if ((y === null)) {
      tree.dO = z;
    } else if ((cmp < 0)) {
      y.bo = z;
    } else {
      y.bp = z;
    }
    $p_scm_RedBlackTree$__fixAfterInsert__scm_RedBlackTree$Tree__scm_RedBlackTree$Node__V(this, tree, z);
    tree.iP = ((1 + tree.iP) | 0);
  }
});
$p.nf = (function(node) {
  if ((node.bp !== null)) {
    return this.n2(node.bp);
  } else {
    var x = node;
    var y = x.y;
    while (true) {
      if ((y !== null)) {
        var $x_2 = x;
        var x$proxy106 = y;
        if ((x$proxy106 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        var $x_1 = ($x_2 === x$proxy106.bp);
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        x = y;
        y = y.y;
      } else {
        break;
      }
    }
    return y;
  }
});
$p.pc = (function(tree, f) {
  var r = tree.dO;
  if ((r !== null)) {
    $p_scm_RedBlackTree$__g$2__F2__scm_RedBlackTree$Node__V(this, f, r);
  }
});
var $d_scm_RedBlackTree$ = new $TypeData().i($c_scm_RedBlackTree$, "scala.collection.mutable.RedBlackTree$", ({
  g0: 1
}));
var $n_scm_RedBlackTree$;
function $m_scm_RedBlackTree$() {
  if ((!$n_scm_RedBlackTree$)) {
    $n_scm_RedBlackTree$ = new $c_scm_RedBlackTree$();
  }
  return $n_scm_RedBlackTree$;
}
/** @constructor */
function $c_scm_RedBlackTree$Node(key, value, red, left, right, parent) {
  this.fe = null;
  this.gV = null;
  this.cJ = false;
  this.bo = null;
  this.bp = null;
  this.y = null;
  this.fe = key;
  this.gV = value;
  this.cJ = red;
  this.bo = left;
  this.bp = right;
  this.y = parent;
}
$p = $c_scm_RedBlackTree$Node.prototype = new $h_O();
$p.constructor = $c_scm_RedBlackTree$Node;
/** @constructor */
function $h_scm_RedBlackTree$Node() {
}
$h_scm_RedBlackTree$Node.prototype = $p;
$p.t = (function() {
  return (((((((((("Node(" + String(this.fe)) + ", ") + String(this.gV)) + ", ") + this.cJ) + ", ") + this.bo) + ", ") + this.bp) + ")");
});
var $d_scm_RedBlackTree$Node = new $TypeData().i($c_scm_RedBlackTree$Node, "scala.collection.mutable.RedBlackTree$Node", ({
  g2: 1
}));
/** @constructor */
function $c_scm_RedBlackTree$Tree(root, size) {
  this.dO = null;
  this.iP = 0;
  this.dO = root;
  this.iP = size;
}
$p = $c_scm_RedBlackTree$Tree.prototype = new $h_O();
$p.constructor = $c_scm_RedBlackTree$Tree;
/** @constructor */
function $h_scm_RedBlackTree$Tree() {
}
$h_scm_RedBlackTree$Tree.prototype = $p;
var $d_scm_RedBlackTree$Tree = new $TypeData().i($c_scm_RedBlackTree$Tree, "scala.collection.mutable.RedBlackTree$Tree", ({
  g3: 1
}));
function $ct_s_math_Numeric$NumericOps__s_math_Numeric__O__($thiz, outer, lhs) {
  $thiz.hI = lhs;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $thiz.hH = outer;
  return $thiz;
}
/** @constructor */
function $c_s_math_Numeric$NumericOps() {
  this.hI = null;
  this.hH = null;
}
$p = $c_s_math_Numeric$NumericOps.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$NumericOps;
/** @constructor */
function $h_s_math_Numeric$NumericOps() {
}
$h_s_math_Numeric$NumericOps.prototype = $p;
$p.mg = (function(rhs) {
  return this.hH.cf(this.hI, rhs);
});
$p.o9 = (function(rhs) {
  return this.hH.dC(this.hI, rhs);
});
$p.oa = (function(rhs) {
  return this.hH.eS(this.hI, rhs);
});
/** @constructor */
function $c_s_math_package$() {
}
$p = $c_s_math_package$.prototype = new $h_O();
$p.constructor = $c_s_math_package$;
/** @constructor */
function $h_s_math_package$() {
}
$h_s_math_package$.prototype = $p;
$p.ql = (function(x_$_lo, x_$_hi) {
  var lo = (x_$_hi >> 31);
  var lo$1 = ((-x_$_lo) | 0);
  var hi$1 = ((((-x_$_hi) | 0) - ((lo$1 !== 0) | 0)) | 0);
  var lo$2 = ((hi$1 >>> 31) | 0);
  var lo$3 = (lo | lo$2);
  var hi$2 = (lo$3 >> 31);
  return $bL(lo$3, hi$2);
});
var $d_s_math_package$ = new $TypeData().i($c_s_math_package$, "scala.math.package$", ({
  gD: 1
}));
var $n_s_math_package$;
function $m_s_math_package$() {
  if ((!$n_s_math_package$)) {
    $n_s_math_package$ = new $c_s_math_package$();
  }
  return $n_s_math_package$;
}
/** @constructor */
function $c_s_reflect_ClassTag$() {
  this.nU = null;
  this.o3 = null;
  this.nV = null;
  this.nY = null;
  this.nZ = null;
  this.nX = null;
  this.nW = null;
  this.nT = null;
  this.o4 = null;
  this.nR = null;
  this.o2 = null;
  this.nS = null;
  this.o0 = null;
  this.o1 = null;
  $n_s_reflect_ClassTag$ = this;
  this.nU = $m_s_reflect_ManifestFactory$ByteManifest$();
  this.o3 = $m_s_reflect_ManifestFactory$ShortManifest$();
  this.nV = $m_s_reflect_ManifestFactory$CharManifest$();
  this.nY = $m_s_reflect_ManifestFactory$IntManifest$();
  this.nZ = $m_s_reflect_ManifestFactory$LongManifest$();
  this.nX = $m_s_reflect_ManifestFactory$FloatManifest$();
  this.nW = $m_s_reflect_ManifestFactory$DoubleManifest$();
  this.nT = $m_s_reflect_ManifestFactory$BooleanManifest$();
  this.o4 = $m_s_reflect_ManifestFactory$UnitManifest$();
  this.nR = $m_s_reflect_ManifestFactory$AnyManifest$();
  this.o2 = $m_s_reflect_ManifestFactory$ObjectManifest$();
  this.nS = $m_s_reflect_ManifestFactory$ObjectManifest$();
  this.o0 = $m_s_reflect_ManifestFactory$NothingManifest$();
  this.o1 = $m_s_reflect_ManifestFactory$NullManifest$();
}
$p = $c_s_reflect_ClassTag$.prototype = new $h_O();
$p.constructor = $c_s_reflect_ClassTag$;
/** @constructor */
function $h_s_reflect_ClassTag$() {
}
$h_s_reflect_ClassTag$.prototype = $p;
$p.kk = (function(runtimeClass1) {
  return ((runtimeClass1 === $d_B.l()) ? $m_s_reflect_ManifestFactory$ByteManifest$() : ((runtimeClass1 === $d_S.l()) ? $m_s_reflect_ManifestFactory$ShortManifest$() : ((runtimeClass1 === $d_C.l()) ? $m_s_reflect_ManifestFactory$CharManifest$() : ((runtimeClass1 === $d_I.l()) ? $m_s_reflect_ManifestFactory$IntManifest$() : ((runtimeClass1 === $d_J.l()) ? $m_s_reflect_ManifestFactory$LongManifest$() : ((runtimeClass1 === $d_F.l()) ? $m_s_reflect_ManifestFactory$FloatManifest$() : ((runtimeClass1 === $d_D.l()) ? $m_s_reflect_ManifestFactory$DoubleManifest$() : ((runtimeClass1 === $d_Z.l()) ? $m_s_reflect_ManifestFactory$BooleanManifest$() : ((runtimeClass1 === $d_V.l()) ? $m_s_reflect_ManifestFactory$UnitManifest$() : ((runtimeClass1 === $d_O.l()) ? $m_s_reflect_ManifestFactory$ObjectManifest$() : ((runtimeClass1 === $d_sr_Nothing$.l()) ? $m_s_reflect_ManifestFactory$NothingManifest$() : ((runtimeClass1 === $d_sr_Null$.l()) ? $m_s_reflect_ManifestFactory$NullManifest$() : new $c_s_reflect_ClassTag$GenericClassTag(runtimeClass1)))))))))))));
});
var $d_s_reflect_ClassTag$ = new $TypeData().i($c_s_reflect_ClassTag$, "scala.reflect.ClassTag$", ({
  gE: 1
}));
var $n_s_reflect_ClassTag$;
function $m_s_reflect_ClassTag$() {
  if ((!$n_s_reflect_ClassTag$)) {
    $n_s_reflect_ClassTag$ = new $c_s_reflect_ClassTag$();
  }
  return $n_s_reflect_ClassTag$;
}
/** @constructor */
function $c_sr_BoxesRunTime$() {
}
$p = $c_sr_BoxesRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_BoxesRunTime$;
/** @constructor */
function $h_sr_BoxesRunTime$() {
}
$h_sr_BoxesRunTime$.prototype = $p;
$p.o = (function(x, y) {
  return ((x === y) || ($is_jl_Number(x) ? this.p5(x, y) : ((x instanceof $Char) ? this.p3(x, y) : ((x === null) ? (y === null) : $dp_equals__O__Z(x, y)))));
});
$p.p5 = (function(xn, y) {
  if ($is_jl_Number(y)) {
    return this.p4(xn, y);
  } else if ((y instanceof $Char)) {
    if (((typeof xn) === "number")) {
      return ((+xn) === y.c);
    } else if ((xn instanceof $Long)) {
      var $x_1 = $uJ(xn);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      var value = y.c;
      var hi = (value >> 31);
      return (((x3_$_lo ^ value) | (x3_$_hi ^ hi)) === 0);
    } else {
      return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
    }
  } else {
    return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
  }
});
$p.p4 = (function(xn, yn) {
  if (((typeof xn) === "number")) {
    var x2 = (+xn);
    if (((typeof yn) === "number")) {
      return (x2 === (+yn));
    } else if ((yn instanceof $Long)) {
      var $x_1 = $uJ(yn);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      return (x2 === ((4.294967296E9 * x3_$_hi) + (x3_$_lo >>> 0.0)));
    } else {
      return (false && yn.m(x2));
    }
  } else if ((xn instanceof $Long)) {
    var $x_2 = $uJ(xn);
    var x3$2_$_lo = $x_2.l;
    var x3$2_$_hi = $x_2.h;
    if ((yn instanceof $Long)) {
      var $x_3 = $uJ(yn);
      var x2$3_$_lo = $x_3.l;
      var x2$3_$_hi = $x_3.h;
      return (((x3$2_$_lo ^ x2$3_$_lo) | (x3$2_$_hi ^ x2$3_$_hi)) === 0);
    } else if (((typeof yn) === "number")) {
      var x3$3 = (+yn);
      return (((4.294967296E9 * x3$2_$_hi) + (x3$2_$_lo >>> 0.0)) === x3$3);
    } else {
      return (false && yn.m($bL(x3$2_$_lo, x3$2_$_hi)));
    }
  } else {
    return ((xn === null) ? (yn === null) : $dp_equals__O__Z(xn, yn));
  }
});
$p.p3 = (function(xc, y) {
  if ((y instanceof $Char)) {
    return (xc.c === y.c);
  } else if ($is_jl_Number(y)) {
    if (((typeof y) === "number")) {
      return ((+y) === xc.c);
    } else if ((y instanceof $Long)) {
      var $x_1 = $uJ(y);
      var x3_$_lo = $x_1.l;
      var x3_$_hi = $x_1.h;
      var value = xc.c;
      var hi = (value >> 31);
      return (((x3_$_lo ^ value) | (x3_$_hi ^ hi)) === 0);
    } else {
      return ((y === null) ? (xc === null) : $dp_equals__O__Z(y, xc));
    }
  } else {
    return ((xc === null) && (y === null));
  }
});
var $d_sr_BoxesRunTime$ = new $TypeData().i($c_sr_BoxesRunTime$, "scala.runtime.BoxesRunTime$", ({
  h9: 1
}));
var $n_sr_BoxesRunTime$;
function $m_sr_BoxesRunTime$() {
  if ((!$n_sr_BoxesRunTime$)) {
    $n_sr_BoxesRunTime$ = new $c_sr_BoxesRunTime$();
  }
  return $n_sr_BoxesRunTime$;
}
var $d_sr_Null$ = new $TypeData().i(0, "scala.runtime.Null$", ({
  hd: 1
}));
/** @constructor */
function $c_sr_RichLong$() {
}
$p = $c_sr_RichLong$.prototype = new $h_O();
$p.constructor = $c_sr_RichLong$;
/** @constructor */
function $h_sr_RichLong$() {
}
$h_sr_RichLong$.prototype = $p;
$p.p2 = (function(this$_$_lo, this$_$_hi, x$0) {
  if ((x$0 instanceof $c_sr_RichLong)) {
    if ((x$0 === null)) {
      var $x_1 = $uJ(null);
      var x$0$2_$_lo = $x_1.l;
      var x$0$2_$_hi = $x_1.h;
    } else {
      var $x_2 = x$0;
      var x$0$2_$_lo = $x_2.gg;
      var x$0$2_$_hi = $x_2.gh;
    }
    return (((this$_$_lo ^ x$0$2_$_lo) | (this$_$_hi ^ x$0$2_$_hi)) === 0);
  } else {
    return false;
  }
});
var $d_sr_RichLong$ = new $TypeData().i($c_sr_RichLong$, "scala.runtime.RichLong$", ({
  hh: 1
}));
var $n_sr_RichLong$;
function $m_sr_RichLong$() {
  if ((!$n_sr_RichLong$)) {
    $n_sr_RichLong$ = new $c_sr_RichLong$();
  }
  return $n_sr_RichLong$;
}
/** @constructor */
function $c_sr_Scala3RunTime$() {
}
$p = $c_sr_Scala3RunTime$.prototype = new $h_O();
$p.constructor = $c_sr_Scala3RunTime$;
/** @constructor */
function $h_sr_Scala3RunTime$() {
}
$h_sr_Scala3RunTime$.prototype = $p;
$p.oB = (function(message) {
  throw new $c_jl_AssertionError(("assertion failed: " + String(message)));
});
$p.A = (function() {
  throw $ct_jl_NullPointerException__T__(new $c_jl_NullPointerException(), "tried to cast away nullability, but value is null");
});
var $d_sr_Scala3RunTime$ = new $TypeData().i($c_sr_Scala3RunTime$, "scala.runtime.Scala3RunTime$", ({
  hi: 1
}));
var $n_sr_Scala3RunTime$;
function $m_sr_Scala3RunTime$() {
  if ((!$n_sr_Scala3RunTime$)) {
    $n_sr_Scala3RunTime$ = new $c_sr_Scala3RunTime$();
  }
  return $n_sr_Scala3RunTime$;
}
/** @constructor */
function $c_sr_ScalaRunTime$() {
}
$p = $c_sr_ScalaRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_ScalaRunTime$;
/** @constructor */
function $h_sr_ScalaRunTime$() {
}
$h_sr_ScalaRunTime$.prototype = $p;
$p.aR = (function(xs, idx) {
  if ((xs instanceof $ac_O)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_I)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_D)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_J)) {
    var $x_1 = xs.a;
    var $x_2 = (idx << 1);
    return $bL($x_1[$x_2], $x_1[(($x_2 + 1) | 0)]);
  }
  if ((xs instanceof $ac_F)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_C)) {
    return $bC(xs.a[idx]);
  }
  if ((xs instanceof $ac_B)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_S)) {
    return xs.a[idx];
  }
  if ((xs instanceof $ac_Z)) {
    return xs.a[idx];
  }
  if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  throw new $c_s_MatchError(xs);
});
$p.dx = (function(xs, idx, value) {
  if ((xs instanceof $ac_O)) {
    xs.a[idx] = value;
    return (void 0);
  }
  if ((xs instanceof $ac_I)) {
    xs.a[idx] = (value | 0);
    return (void 0);
  }
  if ((xs instanceof $ac_D)) {
    xs.a[idx] = (+value);
    return (void 0);
  }
  if ((xs instanceof $ac_J)) {
    var $x_1 = $uJ(value);
    var $x_2 = xs.a;
    var $x_3 = (idx << 1);
    $x_2[$x_3] = $x_1.l;
    $x_2[(($x_3 + 1) | 0)] = $x_1.h;
    return (void 0);
  }
  if ((xs instanceof $ac_F)) {
    xs.a[idx] = Math.fround(value);
    return (void 0);
  }
  if ((xs instanceof $ac_C)) {
    xs.a[idx] = $uC(value);
    return (void 0);
  }
  if ((xs instanceof $ac_B)) {
    xs.a[idx] = (value | 0);
    return (void 0);
  }
  if ((xs instanceof $ac_S)) {
    xs.a[idx] = (value | 0);
    return (void 0);
  }
  if ((xs instanceof $ac_Z)) {
    xs.a[idx] = (!(!value));
    return (void 0);
  }
  if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  throw new $c_s_MatchError(xs);
});
$p.ms = (function(xs) {
  if ((xs instanceof $ac_O)) {
    return xs.i();
  }
  if ((xs instanceof $ac_I)) {
    return xs.i();
  }
  if ((xs instanceof $ac_D)) {
    return xs.i();
  }
  if ((xs instanceof $ac_J)) {
    return xs.i();
  }
  if ((xs instanceof $ac_F)) {
    return xs.i();
  }
  if ((xs instanceof $ac_C)) {
    return xs.i();
  }
  if ((xs instanceof $ac_B)) {
    return xs.i();
  }
  if ((xs instanceof $ac_S)) {
    return xs.i();
  }
  if ((xs instanceof $ac_Z)) {
    return xs.i();
  }
  if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  throw new $c_s_MatchError(xs);
});
$p.aW = (function(x) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(x.at(), (x.O() + "("), ",", ")");
});
var $d_sr_ScalaRunTime$ = new $TypeData().i($c_sr_ScalaRunTime$, "scala.runtime.ScalaRunTime$", ({
  hk: 1
}));
var $n_sr_ScalaRunTime$;
function $m_sr_ScalaRunTime$() {
  if ((!$n_sr_ScalaRunTime$)) {
    $n_sr_ScalaRunTime$ = new $c_sr_ScalaRunTime$();
  }
  return $n_sr_ScalaRunTime$;
}
/** @constructor */
function $c_sr_Statics$() {
}
$p = $c_sr_Statics$.prototype = new $h_O();
$p.constructor = $c_sr_Statics$;
/** @constructor */
function $h_sr_Statics$() {
}
$h_sr_Statics$.prototype = $p;
$p.e = (function(hash, data) {
  var h = this.eO(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.eO = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.L = (function(hash, length) {
  return this.oC((hash ^ length));
});
$p.oC = (function(h0) {
  var h = h0;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.aF = (function(lv_$_lo, lv_$_hi) {
  return ((lv_$_hi === (lv_$_lo >> 31)) ? lv_$_lo : (lv_$_lo ^ lv_$_hi));
});
$p.cQ = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var $x_1 = $m_RTLong$().eb(dv);
    var lv_$_lo = $x_1.l;
    var lv_$_hi = $x_1.h;
    if ((((4.294967296E9 * lv_$_hi) + (lv_$_lo >>> 0.0)) === dv)) {
      return (lv_$_lo ^ lv_$_hi);
    } else {
      var valueInt = (dv | 0);
      if (((valueInt === dv) && ((1.0 / dv) !== (-Infinity)))) {
        return valueInt;
      } else if ((dv !== dv)) {
        return 2146959360;
      } else {
        var fpBitsDataView = $fpBitsDataView;
        fpBitsDataView.setFloat64(0, dv, true);
        return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
      }
    }
  }
});
$p.u = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.cQ((+x));
  } else if ((x instanceof $Long)) {
    var $x_1 = $uJ(x);
    return this.aF($x_1.l, $x_1.h);
  } else {
    return $dp_hashCode__I(x);
  }
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  hn: 1
}));
var $n_sr_Statics$;
function $m_sr_Statics$() {
  if ((!$n_sr_Statics$)) {
    $n_sr_Statics$ = new $c_sr_Statics$();
  }
  return $n_sr_Statics$;
}
/** @constructor */
function $c_s_util_Sorting$() {
}
$p = $c_s_util_Sorting$.prototype = new $h_O();
$p.constructor = $c_s_util_Sorting$;
/** @constructor */
function $h_s_util_Sorting$() {
}
$h_s_util_Sorting$.prototype = $p;
$p.aZ = (function(a, i0, iN, ord) {
  var n = ((iN - i0) | 0);
  if ((n < 2)) {
    return (void 0);
  }
  if ((ord.B($m_sr_ScalaRunTime$().aR(a, i0), $m_sr_ScalaRunTime$().aR(a, ((1 + i0) | 0))) > 0)) {
    var temp = $m_sr_ScalaRunTime$().aR(a, i0);
    $m_sr_ScalaRunTime$().dx(a, i0, $m_sr_ScalaRunTime$().aR(a, ((1 + i0) | 0)));
    $m_sr_ScalaRunTime$().dx(a, ((1 + i0) | 0), temp);
  }
  var m = 2;
  while ((m < n)) {
    var next = $m_sr_ScalaRunTime$().aR(a, ((i0 + m) | 0));
    if ((ord.B(next, $m_sr_ScalaRunTime$().aR(a, ((((i0 + m) | 0) - 1) | 0))) < 0)) {
      var iA = i0;
      var iB = ((((i0 + m) | 0) - 1) | 0);
      while ((((iB - iA) | 0) > 1)) {
        var ix = ((((iA + iB) | 0) >>> 1) | 0);
        if ((ord.B(next, $m_sr_ScalaRunTime$().aR(a, ix)) < 0)) {
          iB = ix;
        } else {
          iA = ix;
        }
      }
      var ix$2 = ((iA + ((ord.B(next, $m_sr_ScalaRunTime$().aR(a, iA)) >= 0) | 0)) | 0);
      var i = ((i0 + m) | 0);
      while ((i > ix$2)) {
        $m_sr_ScalaRunTime$().dx(a, i, $m_sr_ScalaRunTime$().aR(a, ((i - 1) | 0)));
        i = ((i - 1) | 0);
      }
      $m_sr_ScalaRunTime$().dx(a, ix$2, next);
    }
    m = ((1 + m) | 0);
  }
});
$p.a2 = (function(a, i0, iN, ord, scratch, evidence$2) {
  if ((((iN - i0) | 0) < 32)) {
    this.aZ(a, i0, iN, ord);
  } else {
    var iK = ((((i0 + iN) | 0) >>> 1) | 0);
    var sc = ((scratch === null) ? evidence$2.c1(((iK - i0) | 0)) : scratch);
    this.a2(a, i0, iK, ord, sc, evidence$2);
    this.a2(a, iK, iN, ord, sc, evidence$2);
    this.b0(a, i0, iK, iN, ord, sc);
  }
});
$p.b0 = (function(a, i0, iK, iN, ord, scratch) {
  if ((ord.B($m_sr_ScalaRunTime$().aR(a, ((iK - 1) | 0)), $m_sr_ScalaRunTime$().aR(a, iK)) > 0)) {
    var i = i0;
    var jN = ((iK - i0) | 0);
    var j = 0;
    while ((i < iK)) {
      $m_sr_ScalaRunTime$().dx(scratch, j, $m_sr_ScalaRunTime$().aR(a, i));
      i = ((1 + i) | 0);
      j = ((1 + j) | 0);
    }
    var k = i0;
    j = 0;
    while (((i < iN) && (j < jN))) {
      if ((ord.B($m_sr_ScalaRunTime$().aR(a, i), $m_sr_ScalaRunTime$().aR(scratch, j)) < 0)) {
        $m_sr_ScalaRunTime$().dx(a, k, $m_sr_ScalaRunTime$().aR(a, i));
        i = ((1 + i) | 0);
      } else {
        $m_sr_ScalaRunTime$().dx(a, k, $m_sr_ScalaRunTime$().aR(scratch, j));
        j = ((1 + j) | 0);
      }
      k = ((1 + k) | 0);
    }
    while ((j < jN)) {
      $m_sr_ScalaRunTime$().dx(a, k, $m_sr_ScalaRunTime$().aR(scratch, j));
      j = ((1 + j) | 0);
      k = ((1 + k) | 0);
    }
  }
});
$p.qj = (function(a, from, until) {
  var i = from;
  var n = 0;
  while ((i < until)) {
    if ((!a.a[i])) {
      n = ((1 + n) | 0);
    }
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < n)) {
    a.a[((from + i) | 0)] = false;
    i = ((1 + i) | 0);
  }
  while ((((from + i) | 0) < until)) {
    a.a[((from + i) | 0)] = true;
    i = ((1 + i) | 0);
  }
});
$p.kY = (function(a, from, until, evidence$4) {
  $m_s_math_Ordering$();
  if ((a instanceof $ac_O)) {
    if ((($m_jl_reflect_Array$().R(a) > 1) && (evidence$4 === null))) {
      throw $ct_jl_NullPointerException__T__(new $c_jl_NullPointerException(), "Ordering");
    }
    $m_ju_Arrays$().qr(a, from, until, evidence$4);
  } else if ((a instanceof $ac_I)) {
    if ((evidence$4 === $m_s_math_Ordering$Int$())) {
      $m_ju_Arrays$().qo(a, from, until);
    } else {
      var evidence$2 = $m_s_reflect_ManifestFactory$IntManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK = ((((from + until) | 0) >>> 1) | 0);
        var sc = new $ac_I(((iK - from) | 0));
        if ((((iK - from) | 0) < 32)) {
          this.aZ(a, from, iK, evidence$4);
        } else {
          var iK$1 = ((((from + iK) | 0) >>> 1) | 0);
          this.a2(a, from, iK$1, evidence$4, sc, evidence$2);
          this.a2(a, iK$1, iK, evidence$4, sc, evidence$2);
          this.b0(a, from, iK$1, iK, evidence$4, sc);
        }
        if ((((until - iK) | 0) < 32)) {
          this.aZ(a, iK, until, evidence$4);
        } else {
          var iK$2 = ((((iK + until) | 0) >>> 1) | 0);
          this.a2(a, iK, iK$2, evidence$4, sc, evidence$2);
          this.a2(a, iK$2, until, evidence$4, sc, evidence$2);
          this.b0(a, iK, iK$2, until, evidence$4, sc);
        }
        this.b0(a, from, iK, until, evidence$4, sc);
      }
    }
  } else if ((a instanceof $ac_D)) {
    var evidence$2$1 = $m_s_reflect_ManifestFactory$DoubleManifest$();
    if ((((until - from) | 0) < 32)) {
      this.aZ(a, from, until, evidence$4);
    } else {
      var iK$3 = ((((from + until) | 0) >>> 1) | 0);
      var sc$1 = new $ac_D(((iK$3 - from) | 0));
      if ((((iK$3 - from) | 0) < 32)) {
        this.aZ(a, from, iK$3, evidence$4);
      } else {
        var iK$4 = ((((from + iK$3) | 0) >>> 1) | 0);
        this.a2(a, from, iK$4, evidence$4, sc$1, evidence$2$1);
        this.a2(a, iK$4, iK$3, evidence$4, sc$1, evidence$2$1);
        this.b0(a, from, iK$4, iK$3, evidence$4, sc$1);
      }
      if ((((until - iK$3) | 0) < 32)) {
        this.aZ(a, iK$3, until, evidence$4);
      } else {
        var iK$5 = ((((iK$3 + until) | 0) >>> 1) | 0);
        this.a2(a, iK$3, iK$5, evidence$4, sc$1, evidence$2$1);
        this.a2(a, iK$5, until, evidence$4, sc$1, evidence$2$1);
        this.b0(a, iK$3, iK$5, until, evidence$4, sc$1);
      }
      this.b0(a, from, iK$3, until, evidence$4, sc$1);
    }
  } else if ((a instanceof $ac_J)) {
    if ((evidence$4 === $m_s_math_Ordering$Long$())) {
      $m_ju_Arrays$().qp(a, from, until);
    } else {
      var evidence$2$2 = $m_s_reflect_ManifestFactory$LongManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK$6 = ((((from + until) | 0) >>> 1) | 0);
        var sc$2 = new $ac_J(((iK$6 - from) | 0));
        if ((((iK$6 - from) | 0) < 32)) {
          this.aZ(a, from, iK$6, evidence$4);
        } else {
          var iK$7 = ((((from + iK$6) | 0) >>> 1) | 0);
          this.a2(a, from, iK$7, evidence$4, sc$2, evidence$2$2);
          this.a2(a, iK$7, iK$6, evidence$4, sc$2, evidence$2$2);
          this.b0(a, from, iK$7, iK$6, evidence$4, sc$2);
        }
        if ((((until - iK$6) | 0) < 32)) {
          this.aZ(a, iK$6, until, evidence$4);
        } else {
          var iK$8 = ((((iK$6 + until) | 0) >>> 1) | 0);
          this.a2(a, iK$6, iK$8, evidence$4, sc$2, evidence$2$2);
          this.a2(a, iK$8, until, evidence$4, sc$2, evidence$2$2);
          this.b0(a, iK$6, iK$8, until, evidence$4, sc$2);
        }
        this.b0(a, from, iK$6, until, evidence$4, sc$2);
      }
    }
  } else if ((a instanceof $ac_F)) {
    var evidence$2$3 = $m_s_reflect_ManifestFactory$FloatManifest$();
    if ((((until - from) | 0) < 32)) {
      this.aZ(a, from, until, evidence$4);
    } else {
      var iK$9 = ((((from + until) | 0) >>> 1) | 0);
      var sc$3 = new $ac_F(((iK$9 - from) | 0));
      if ((((iK$9 - from) | 0) < 32)) {
        this.aZ(a, from, iK$9, evidence$4);
      } else {
        var iK$10 = ((((from + iK$9) | 0) >>> 1) | 0);
        this.a2(a, from, iK$10, evidence$4, sc$3, evidence$2$3);
        this.a2(a, iK$10, iK$9, evidence$4, sc$3, evidence$2$3);
        this.b0(a, from, iK$10, iK$9, evidence$4, sc$3);
      }
      if ((((until - iK$9) | 0) < 32)) {
        this.aZ(a, iK$9, until, evidence$4);
      } else {
        var iK$11 = ((((iK$9 + until) | 0) >>> 1) | 0);
        this.a2(a, iK$9, iK$11, evidence$4, sc$3, evidence$2$3);
        this.a2(a, iK$11, until, evidence$4, sc$3, evidence$2$3);
        this.b0(a, iK$9, iK$11, until, evidence$4, sc$3);
      }
      this.b0(a, from, iK$9, until, evidence$4, sc$3);
    }
  } else if ((a instanceof $ac_C)) {
    if ((evidence$4 === $m_s_math_Ordering$Char$())) {
      $m_ju_Arrays$().qn(a, from, until);
    } else {
      var evidence$2$4 = $m_s_reflect_ManifestFactory$CharManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK$12 = ((((from + until) | 0) >>> 1) | 0);
        var sc$4 = new $ac_C(((iK$12 - from) | 0));
        if ((((iK$12 - from) | 0) < 32)) {
          this.aZ(a, from, iK$12, evidence$4);
        } else {
          var iK$13 = ((((from + iK$12) | 0) >>> 1) | 0);
          this.a2(a, from, iK$13, evidence$4, sc$4, evidence$2$4);
          this.a2(a, iK$13, iK$12, evidence$4, sc$4, evidence$2$4);
          this.b0(a, from, iK$13, iK$12, evidence$4, sc$4);
        }
        if ((((until - iK$12) | 0) < 32)) {
          this.aZ(a, iK$12, until, evidence$4);
        } else {
          var iK$14 = ((((iK$12 + until) | 0) >>> 1) | 0);
          this.a2(a, iK$12, iK$14, evidence$4, sc$4, evidence$2$4);
          this.a2(a, iK$14, until, evidence$4, sc$4, evidence$2$4);
          this.b0(a, iK$12, iK$14, until, evidence$4, sc$4);
        }
        this.b0(a, from, iK$12, until, evidence$4, sc$4);
      }
    }
  } else if ((a instanceof $ac_B)) {
    if ((evidence$4 === $m_s_math_Ordering$Byte$())) {
      $m_ju_Arrays$().qm(a, from, until);
    } else {
      var evidence$2$5 = $m_s_reflect_ManifestFactory$ByteManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK$15 = ((((from + until) | 0) >>> 1) | 0);
        var sc$5 = new $ac_B(((iK$15 - from) | 0));
        if ((((iK$15 - from) | 0) < 32)) {
          this.aZ(a, from, iK$15, evidence$4);
        } else {
          var iK$16 = ((((from + iK$15) | 0) >>> 1) | 0);
          this.a2(a, from, iK$16, evidence$4, sc$5, evidence$2$5);
          this.a2(a, iK$16, iK$15, evidence$4, sc$5, evidence$2$5);
          this.b0(a, from, iK$16, iK$15, evidence$4, sc$5);
        }
        if ((((until - iK$15) | 0) < 32)) {
          this.aZ(a, iK$15, until, evidence$4);
        } else {
          var iK$17 = ((((iK$15 + until) | 0) >>> 1) | 0);
          this.a2(a, iK$15, iK$17, evidence$4, sc$5, evidence$2$5);
          this.a2(a, iK$17, until, evidence$4, sc$5, evidence$2$5);
          this.b0(a, iK$15, iK$17, until, evidence$4, sc$5);
        }
        this.b0(a, from, iK$15, until, evidence$4, sc$5);
      }
    }
  } else if ((a instanceof $ac_S)) {
    if ((evidence$4 === $m_s_math_Ordering$Short$())) {
      $m_ju_Arrays$().qq(a, from, until);
    } else {
      var evidence$2$6 = $m_s_reflect_ManifestFactory$ShortManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK$18 = ((((from + until) | 0) >>> 1) | 0);
        var sc$6 = new $ac_S(((iK$18 - from) | 0));
        if ((((iK$18 - from) | 0) < 32)) {
          this.aZ(a, from, iK$18, evidence$4);
        } else {
          var iK$19 = ((((from + iK$18) | 0) >>> 1) | 0);
          this.a2(a, from, iK$19, evidence$4, sc$6, evidence$2$6);
          this.a2(a, iK$19, iK$18, evidence$4, sc$6, evidence$2$6);
          this.b0(a, from, iK$19, iK$18, evidence$4, sc$6);
        }
        if ((((until - iK$18) | 0) < 32)) {
          this.aZ(a, iK$18, until, evidence$4);
        } else {
          var iK$20 = ((((iK$18 + until) | 0) >>> 1) | 0);
          this.a2(a, iK$18, iK$20, evidence$4, sc$6, evidence$2$6);
          this.a2(a, iK$20, until, evidence$4, sc$6, evidence$2$6);
          this.b0(a, iK$18, iK$20, until, evidence$4, sc$6);
        }
        this.b0(a, from, iK$18, until, evidence$4, sc$6);
      }
    }
  } else if ((a instanceof $ac_Z)) {
    if ((evidence$4 === $m_s_math_Ordering$Boolean$())) {
      this.qj(a, from, until);
    } else {
      var evidence$2$7 = $m_s_reflect_ManifestFactory$BooleanManifest$();
      if ((((until - from) | 0) < 32)) {
        this.aZ(a, from, until, evidence$4);
      } else {
        var iK$21 = ((((from + until) | 0) >>> 1) | 0);
        var sc$7 = new $ac_Z(((iK$21 - from) | 0));
        if ((((iK$21 - from) | 0) < 32)) {
          this.aZ(a, from, iK$21, evidence$4);
        } else {
          var iK$22 = ((((from + iK$21) | 0) >>> 1) | 0);
          this.a2(a, from, iK$22, evidence$4, sc$7, evidence$2$7);
          this.a2(a, iK$22, iK$21, evidence$4, sc$7, evidence$2$7);
          this.b0(a, from, iK$22, iK$21, evidence$4, sc$7);
        }
        if ((((until - iK$21) | 0) < 32)) {
          this.aZ(a, iK$21, until, evidence$4);
        } else {
          var iK$23 = ((((iK$21 + until) | 0) >>> 1) | 0);
          this.a2(a, iK$21, iK$23, evidence$4, sc$7, evidence$2$7);
          this.a2(a, iK$23, until, evidence$4, sc$7, evidence$2$7);
          this.b0(a, iK$21, iK$23, until, evidence$4, sc$7);
        }
        this.b0(a, from, iK$21, until, evidence$4, sc$7);
      }
    }
  } else if ((a === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(a);
  }
});
var $d_s_util_Sorting$ = new $TypeData().i($c_s_util_Sorting$, "scala.util.Sorting$", ({
  ht: 1
}));
var $n_s_util_Sorting$;
function $m_s_util_Sorting$() {
  if ((!$n_s_util_Sorting$)) {
    $n_s_util_Sorting$ = new $c_s_util_Sorting$();
  }
  return $n_s_util_Sorting$;
}
/** @constructor */
function $c_s_util_hashing_MurmurHash3() {
}
$p = $c_s_util_hashing_MurmurHash3.prototype = new $h_O();
$p.constructor = $c_s_util_hashing_MurmurHash3;
/** @constructor */
function $h_s_util_hashing_MurmurHash3() {
}
$h_s_util_hashing_MurmurHash3.prototype = $p;
$p.e = (function(hash, data) {
  var h = this.eO(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return ((Math.imul(5, h) - 430675100) | 0);
});
$p.eO = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.L = (function(hash, length) {
  return this.ig((hash ^ length));
});
$p.ig = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.ns = (function(x, y, seed) {
  var h = seed;
  h = this.e(h, $f_T__hashCode__I("Tuple2"));
  h = this.e(h, x);
  h = this.e(h, y);
  return this.L(h, 2);
});
$p.eP = (function(x, seed, ignorePrefix) {
  var arr = x.M();
  if ((arr === 0)) {
    return ((!ignorePrefix) ? $f_T__hashCode__I(x.O()) : seed);
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.e(h, $f_T__hashCode__I(x.O()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.e(h, $m_sr_Statics$().u(x.N(i)));
      i = ((1 + i) | 0);
    }
    return this.L(h, arr);
  }
});
$p.l0 = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.d();
  while (iterator.n()) {
    var x = iterator.f();
    var h = $m_sr_Statics$().u(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.e(h$2, a);
  h$2 = this.e(h$2, b);
  h$2 = this.eO(h$2, c);
  return this.L(h$2, n);
});
$p.pV = (function(xs, seed) {
  var it = xs.d();
  var h = seed;
  if ((!it.n())) {
    return this.L(h, 0);
  }
  var x0 = it.f();
  if ((!it.n())) {
    return this.L(this.e(h, $m_sr_Statics$().u(x0)), 1);
  }
  var x1 = it.f();
  var initial = $m_sr_Statics$().u(x0);
  h = this.e(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().u(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.n()) {
    h = this.e(h, prev);
    var hash = $m_sr_Statics$().u(it.f());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.e(h, hash);
      i = ((1 + i) | 0);
      while (it.n()) {
        h = this.e(h, $m_sr_Statics$().u(it.f()));
        i = ((1 + i) | 0);
      }
      return this.L(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.ig(this.e(this.e(h0, rangeDiff), prev));
});
$p.by = (function(a, seed) {
  var h = seed;
  var l = $m_jl_reflect_Array$().R(a);
  switch (l) {
    case 0: {
      return this.L(h, 0);
      break;
    }
    case 1: {
      return this.L(this.e(h, $m_sr_Statics$().u($m_sr_ScalaRunTime$().aR(a, 0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().u($m_sr_ScalaRunTime$().aR(a, 0));
      h = this.e(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().u($m_sr_ScalaRunTime$().aR(a, 1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.e(h, prev);
        var hash = $m_sr_Statics$().u($m_sr_ScalaRunTime$().aR(a, i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.e(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.e(h, $m_sr_Statics$().u($m_sr_ScalaRunTime$().aR(a, i)));
            i = ((1 + i) | 0);
          }
          return this.L(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.ig(this.e(this.e(h0, rangeDiff), prev));
    }
  }
});
$p.q0 = (function(start, step, last, seed) {
  return this.ig(this.e(this.e(this.e(seed, start), step), last));
});
$p.pu = (function(a, seed) {
  var h = seed;
  var l = a.k();
  switch (l) {
    case 0: {
      return this.L(h, 0);
      break;
    }
    case 1: {
      return this.L(this.e(h, $m_sr_Statics$().u(a.s(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().u(a.s(0));
      h = this.e(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().u(a.s(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.e(h, prev);
        var hash = $m_sr_Statics$().u(a.s(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.e(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.e(h, $m_sr_Statics$().u(a.s(i)));
            i = ((1 + i) | 0);
          }
          return this.L(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.ig(this.e(this.e(h0, rangeDiff), prev));
    }
  }
});
$p.pC = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.g())) {
    var head = elems.w();
    var tail = elems.aG();
    var hash = $m_sr_Statics$().u(head);
    h = this.e(h, hash);
    switch (rangeState) {
      case 0: {
        initial = hash;
        rangeState = 1;
        break;
      }
      case 1: {
        rangeDiff = ((hash - prev) | 0);
        rangeState = 2;
        break;
      }
      case 2: {
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          rangeState = 3;
        }
        break;
      }
    }
    prev = hash;
    n = ((1 + n) | 0);
    elems = tail;
  }
  return ((rangeState === 2) ? this.q0(initial, rangeDiff, prev, seed) : this.L(h, n));
});
/** @constructor */
function $c_jl_Character$() {
  this.jp = null;
  $n_jl_Character$ = this;
  this.jp = $constArrUDiffs_I(67, "1C]4m6m=c4]4]4]4]4]4]4]4]4]3g4]2m9]2m1Jm1m9s4g5mm6]3]4mm12>mEm1m6m1]3]=]DI]1<m24mIs4g2c4w9];]4]<]3m3m=m3mH]8]2m=mBHm3]4mK3{gggg2:g=m@]13]4E]");
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.kq = (function(codePoint, radix) {
  if ((codePoint < 256)) {
    var value = (((((codePoint - 48) | 0) >>> 0) <= 9) ? ((codePoint - 48) | 0) : (((((codePoint - 65) | 0) >>> 0) <= 25) ? ((codePoint - 55) | 0) : (((((codePoint - 97) | 0) >>> 0) <= 25) ? ((codePoint - 87) | 0) : (-1))));
  } else if (((((codePoint - 65313) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65303) | 0);
  } else if (((((codePoint - 65345) | 0) >>> 0) <= 25)) {
    var value = ((codePoint - 65335) | 0);
  } else {
    var p = $m_ju_Arrays$().oE(this.jp, codePoint);
    var zeroCodePointIndex = ((p < 0) ? (((-2) - p) | 0) : p);
    if ((zeroCodePointIndex < 0)) {
      var value = (-1);
    } else {
      var v = ((codePoint - this.jp.a[zeroCodePointIndex]) | 0);
      var value = ((v > 9) ? (-1) : v);
    }
  }
  return ((value < radix) ? value : (-1));
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  d4: 1,
  a: 1
}));
var $n_jl_Character$;
function $m_jl_Character$() {
  if ((!$n_jl_Character$)) {
    $n_jl_Character$ = new $c_jl_Character$();
  }
  return $n_jl_Character$;
}
/** @constructor */
function $c_jl_Double$() {
}
$p = $c_jl_Double$.prototype = new $h_O();
$p.constructor = $c_jl_Double$;
/** @constructor */
function $h_jl_Double$() {
}
$h_jl_Double$.prototype = $p;
$p.ko = (function(a, b) {
  if ((a !== a)) {
    return ((b === b) | 0);
  } else if ((b !== b)) {
    return (-1);
  } else if ((a === b)) {
    if ((a === 0.0)) {
      var ainf = (1.0 / a);
      return ((ainf === (1.0 / b)) ? 0 : ((ainf < 0.0) ? (-1) : 1));
    } else {
      return 0;
    }
  } else {
    return ((a < b) ? (-1) : 1);
  }
});
var $d_jl_Double$ = new $TypeData().i($c_jl_Double$, "java.lang.Double$", ({
  d7: 1,
  a: 1
}));
var $n_jl_Double$;
function $m_jl_Double$() {
  if ((!$n_jl_Double$)) {
    $n_jl_Double$ = new $c_jl_Double$();
  }
  return $n_jl_Double$;
}
/** @constructor */
function $c_jl_Integer$() {
}
$p = $c_jl_Integer$.prototype = new $h_O();
$p.constructor = $c_jl_Integer$;
/** @constructor */
function $h_jl_Integer$() {
}
$h_jl_Integer$.prototype = $p;
$p.id = (function(s) {
  throw new $c_jl_NumberFormatException((("For input string: \"" + s) + "\""));
});
$p.kG = (function(s, radix, overflowBarrier) {
  if ((s === null)) {
    $m_jl_Integer$().id(s);
  }
  var len = s.length;
  if ((len === 0)) {
    $m_jl_Integer$().id(s);
  }
  var character = $m_jl_Character$();
  var firstChar = s.charCodeAt(0);
  var negative = (firstChar === 45);
  var sign = (negative ? (-1) : 0);
  var i = ((negative || (firstChar === 43)) | 0);
  if ((i >= len)) {
    $m_jl_Integer$().id(s);
  }
  var java$lang$IntFloatBits$Int32Box$$value = 0;
  java$lang$IntFloatBits$Int32Box$$value = 0;
  while ((i !== len)) {
    var x = character.kq(s.charCodeAt(i), radix);
    if (((x < 0) || ((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (overflowBarrier >>> 0)))) {
      $m_jl_Integer$().id(s);
    }
    var x$2 = java$lang$IntFloatBits$Int32Box$$value;
    var x$3 = Math.imul(x$2, radix);
    var v = ((x$3 + x) | 0);
    java$lang$IntFloatBits$Int32Box$$value = v;
    i = ((1 + i) | 0);
  }
  if (((java$lang$IntFloatBits$Int32Box$$value >>> 0) > (((2147483647 - sign) | 0) >>> 0))) {
    $m_jl_Integer$().id(s);
  }
  return (((java$lang$IntFloatBits$Int32Box$$value ^ sign) - sign) | 0);
});
$p.cb = (function(i) {
  var t1 = ((i - (1431655765 & (i >> 1))) | 0);
  var t2 = (((858993459 & t1) + (858993459 & (t1 >> 2))) | 0);
  return (Math.imul(16843009, (252645135 & ((t2 + (t2 >> 4)) | 0))) >> 24);
});
var $d_jl_Integer$ = new $TypeData().i($c_jl_Integer$, "java.lang.Integer$", ({
  dc: 1,
  a: 1
}));
var $n_jl_Integer$;
function $m_jl_Integer$() {
  if ((!$n_jl_Integer$)) {
    $n_jl_Integer$ = new $c_jl_Integer$();
  }
  return $n_jl_Integer$;
}
/** @constructor */
function $c_jl_Number() {
}
$p = $c_jl_Number.prototype = new $h_O();
$p.constructor = $c_jl_Number;
/** @constructor */
function $h_jl_Number() {
}
$h_jl_Number.prototype = $p;
function $is_jl_Number(obj) {
  return (((obj instanceof $c_jl_Number) || ((typeof obj) === "number")) || (obj instanceof $Long));
}
function $isArrayOf_jl_Number(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.al)));
}
/** @constructor */
function $c_jl_String$() {
}
$p = $c_jl_String$.prototype = new $h_O();
$p.constructor = $c_jl_String$;
/** @constructor */
function $h_jl_String$() {
}
$h_jl_String$.prototype = $p;
$p.pL = (function(value, offset, count) {
  var endOffset = ((offset + count) | 0);
  var result = "";
  var i = offset;
  while ((i !== endOffset)) {
    result = (result + $cToS(value.a[i]));
    i = ((1 + i) | 0);
  }
  return result;
});
var $d_jl_String$ = new $TypeData().i($c_jl_String$, "java.lang.String$", ({
  dj: 1,
  a: 1
}));
var $n_jl_String$;
function $m_jl_String$() {
  if ((!$n_jl_String$)) {
    $n_jl_String$ = new $c_jl_String$();
  }
  return $n_jl_String$;
}
function $ct_jl_Throwable__T__Z__Z__($thiz, message, enableSuppression, writableStackTrace) {
  $thiz.l6 = message;
  if (writableStackTrace) {
    $thiz.p8();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.l6 = null;
  }
  jf() {
    return this.l6;
  }
  p8() {
    var reference = (false ? this.qG : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  t() {
    var className = $objectClassName(this);
    var message = this.jf();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  p() {
    return $c_O.prototype.p.call(this);
  }
  m(that) {
    return $c_O.prototype.m.call(this, that);
  }
  get "message"() {
    var m = this.jf();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.t();
  }
}
function $isArrayOf_jl_Throwable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.N)));
}
/** @constructor */
function $c_ju_Arrays$NaturalComparator$() {
}
$p = $c_ju_Arrays$NaturalComparator$.prototype = new $h_O();
$p.constructor = $c_ju_Arrays$NaturalComparator$;
/** @constructor */
function $h_ju_Arrays$NaturalComparator$() {
}
$h_ju_Arrays$NaturalComparator$.prototype = $p;
$p.B = (function(o1, o2) {
  return $dp_compareTo__O__I(o1, o2);
});
var $d_ju_Arrays$NaturalComparator$ = new $TypeData().i($c_ju_Arrays$NaturalComparator$, "java.util.Arrays$NaturalComparator$", ({
  dr: 1,
  A: 1
}));
var $n_ju_Arrays$NaturalComparator$;
function $m_ju_Arrays$NaturalComparator$() {
  if ((!$n_ju_Arrays$NaturalComparator$)) {
    $n_ju_Arrays$NaturalComparator$ = new $c_ju_Arrays$NaturalComparator$();
  }
  return $n_ju_Arrays$NaturalComparator$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$.prototype = $p;
$p.dS = (function(a, i, v) {
  a.a[i] = v;
});
$p.ck = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$, "java.util.internal.GenericArrayOps$ReusableAnyRefArrayOps$", ({
  dy: 1,
  ar: 1
}));
var $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
function $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$ = new $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
}
function $p_ju_regex_Matcher__ensureLastMatch__O($thiz) {
  if (($thiz.ir === null)) {
    throw new $c_jl_IllegalStateException("No match available");
  }
  return $thiz.ir;
}
/** @constructor */
function $c_ju_regex_Matcher(pattern0, input0) {
  this.l8 = null;
  this.l7 = null;
  this.l9 = 0;
  this.jr = null;
  this.js = 0;
  this.ir = null;
  this.l8 = pattern0;
  this.l7 = input0;
  this.l9 = 0;
  this.jr = this.l7;
  this.js = 0;
  this.ir = null;
}
$p = $c_ju_regex_Matcher.prototype = new $h_O();
$p.constructor = $c_ju_regex_Matcher;
/** @constructor */
function $h_ju_regex_Matcher() {
}
$h_ju_regex_Matcher.prototype = $p;
$p.p9 = (function() {
  var this$1 = this.l8;
  var input = this.jr;
  var start = this.js;
  var mtch = this$1.py(input, start);
  var end = (this$1.jt.lastIndex | 0);
  this.js = ((mtch !== null) ? ((end === (mtch.index | 0)) ? ((1 + end) | 0) : end) : ((1 + this.jr.length) | 0));
  this.ir = mtch;
  return (mtch !== null);
});
$p.nn = (function() {
  return ((($p_ju_regex_Matcher__ensureLastMatch__O(this).index | 0) + this.l9) | 0);
});
$p.mH = (function() {
  return ((this.nn() + this.pq().length) | 0);
});
$p.pq = (function() {
  return $p_ju_regex_Matcher__ensureLastMatch__O(this)[0];
});
var $d_ju_regex_Matcher = new $TypeData().i($c_ju_regex_Matcher, "java.util.regex.Matcher", ({
  dB: 1,
  dA: 1
}));
/** @constructor */
function $c_ju_regex_Pattern(_pattern, _flags, jsPattern, jsFlags, sticky, groupCount, groupNumberMap, namedGroups) {
  this.la = null;
  this.lb = null;
  this.lc = false;
  this.jt = null;
  this.la = _pattern;
  this.lb = jsFlags;
  this.lc = sticky;
  this.jt = new RegExp(jsPattern, (this.lb + (this.lc ? "gy" : "g")));
  new RegExp((("^(?:" + jsPattern) + ")$"), jsFlags);
}
$p = $c_ju_regex_Pattern.prototype = new $h_O();
$p.constructor = $c_ju_regex_Pattern;
/** @constructor */
function $h_ju_regex_Pattern() {
}
$h_ju_regex_Pattern.prototype = $p;
$p.py = (function(input, start) {
  var regexp = this.jt;
  regexp.lastIndex = start;
  return regexp.exec(input);
});
$p.t = (function() {
  return this.la;
});
$p.pz = (function(inputStr, limit) {
  if ((inputStr === "")) {
    return new ($d_T.r().C)([""]);
  } else {
    var lim = ((limit > 0) ? limit : 2147483647);
    var matcher = new $c_ju_regex_Matcher(this, inputStr);
    var result = [];
    var prevEnd = 0;
    while ((((result.length | 0) < ((lim - 1) | 0)) && matcher.p9())) {
      if ((matcher.mH() !== 0)) {
        var beginIndex = prevEnd;
        var endIndex = matcher.nn();
        var $x_1 = result.push(inputStr.substring(beginIndex, endIndex));
      }
      prevEnd = matcher.mH();
    }
    var beginIndex$1 = prevEnd;
    result.push(inputStr.substring(beginIndex$1));
    var actualLength = (result.length | 0);
    if ((limit === 0)) {
      while (true) {
        if ((actualLength !== 0)) {
          var x = result[((actualLength - 1) | 0)];
          var $x_2 = ((x !== null) && $dp_equals__O__Z(x, ""));
        } else {
          var $x_2 = false;
        }
        if ($x_2) {
          actualLength = ((actualLength - 1) | 0);
        } else {
          break;
        }
      }
    }
    var r = new ($d_T.r().C)(actualLength);
    var end = actualLength;
    var i = 0;
    while ((i < end)) {
      var value = i;
      r.a[value] = result[value];
      i = ((1 + i) | 0);
    }
    return r;
  }
});
var $d_ju_regex_Pattern = new $TypeData().i($c_ju_regex_Pattern, "java.util.regex.Pattern", ({
  dC: 1,
  a: 1
}));
/** @constructor */
function $c_s_LowPriorityImplicits() {
}
$p = $c_s_LowPriorityImplicits.prototype = new $h_s_LowPriorityImplicits2();
$p.constructor = $c_s_LowPriorityImplicits;
/** @constructor */
function $h_s_LowPriorityImplicits() {
}
$h_s_LowPriorityImplicits.prototype = $p;
$p.qF = (function(xs) {
  if ((xs === null)) {
    return null;
  } else if ((xs.a.length === 0)) {
    var this$2 = $m_scm_ArraySeq$();
    $m_s_reflect_ManifestFactory$ObjectManifest$();
    return this$2.k7;
  } else {
    return new $c_scm_ArraySeq$ofRef(xs);
  }
});
/** @constructor */
function $c_sci_LazyList$Uninitialized$() {
}
$p = $c_sci_LazyList$Uninitialized$.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$Uninitialized$;
/** @constructor */
function $h_sci_LazyList$Uninitialized$() {
}
$h_sci_LazyList$Uninitialized$.prototype = $p;
var $d_sci_LazyList$Uninitialized$ = new $TypeData().i($c_sci_LazyList$Uninitialized$, "scala.collection.immutable.LazyList$Uninitialized$", ({
  eT: 1,
  a: 1
}));
var $n_sci_LazyList$Uninitialized$;
function $m_sci_LazyList$Uninitialized$() {
  if ((!$n_sci_LazyList$Uninitialized$)) {
    $n_sci_LazyList$Uninitialized$ = new $c_sci_LazyList$Uninitialized$();
  }
  return $n_sci_LazyList$Uninitialized$;
}
/** @constructor */
function $c_sci_MapNode() {
}
$p = $c_sci_MapNode.prototype = new $h_sci_Node();
$p.constructor = $c_sci_MapNode;
/** @constructor */
function $h_sci_MapNode() {
}
$h_sci_MapNode.prototype = $p;
function $p_sci_Range$__description__I__I__I__Z__T($thiz, start, end, step, isInclusive) {
  return ((((start + (isInclusive ? " to " : " until ")) + end) + " by ") + step);
}
/** @constructor */
function $c_sci_Range$() {
}
$p = $c_sci_Range$.prototype = new $h_O();
$p.constructor = $c_sci_Range$;
/** @constructor */
function $h_sci_Range$() {
}
$h_sci_Range$.prototype = $p;
$p.nd = (function(start, end, step, isInclusive) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ($p_sci_Range$__description__I__I__I__Z__T(this, start, end, step, isInclusive) + ": seqs cannot contain more than Int.MaxValue elements."));
});
var $d_sci_Range$ = new $TypeData().i($c_sci_Range$, "scala.collection.immutable.Range$", ({
  fi: 1,
  a: 1
}));
var $n_sci_Range$;
function $m_sci_Range$() {
  if ((!$n_sci_Range$)) {
    $n_sci_Range$ = new $c_sci_Range$();
  }
  return $n_sci_Range$;
}
function $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable($thiz, elems) {
  if ((elems === $thiz)) {
    $thiz.bq($m_scm_Buffer$().jc(elems));
  } else {
    var it = elems.d();
    while (it.n()) {
      $thiz.aa(it.f());
    }
  }
  return $thiz;
}
/** @constructor */
function $c_s_math_Integral$IntegralOps(outer, lhs) {
  this.hI = null;
  this.hH = null;
  this.m6 = null;
  this.m5 = null;
  this.m6 = lhs;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.m5 = outer;
  $ct_s_math_Numeric$NumericOps__s_math_Numeric__O__(this, outer, lhs);
}
$p = $c_s_math_Integral$IntegralOps.prototype = new $h_s_math_Numeric$NumericOps();
$p.constructor = $c_s_math_Integral$IntegralOps;
/** @constructor */
function $h_s_math_Integral$IntegralOps() {
}
$h_s_math_Integral$IntegralOps.prototype = $p;
$p.o8 = (function(rhs) {
  return this.m5.fw(this.m6, rhs);
});
var $d_s_math_Integral$IntegralOps = new $TypeData().i($c_s_math_Integral$IntegralOps, "scala.math.Integral$IntegralOps", ({
  ga: 1,
  gk: 1
}));
/** @constructor */
function $c_s_math_Ordering$() {
}
$p = $c_s_math_Ordering$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$;
/** @constructor */
function $h_s_math_Ordering$() {
}
$h_s_math_Ordering$.prototype = $p;
var $d_s_math_Ordering$ = new $TypeData().i($c_s_math_Ordering$, "scala.math.Ordering$", ({
  go: 1,
  gb: 1
}));
var $n_s_math_Ordering$;
function $m_s_math_Ordering$() {
  if ((!$n_s_math_Ordering$)) {
    $n_s_math_Ordering$ = new $c_s_math_Ordering$();
  }
  return $n_s_math_Ordering$;
}
/** @constructor */
function $c_sr_AbstractFunction0() {
}
$p = $c_sr_AbstractFunction0.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction0;
/** @constructor */
function $h_sr_AbstractFunction0() {
}
$h_sr_AbstractFunction0.prototype = $p;
$p.t = (function() {
  return "<function0>";
});
/** @constructor */
function $c_sr_AbstractFunction1() {
}
$p = $c_sr_AbstractFunction1.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction1;
/** @constructor */
function $h_sr_AbstractFunction1() {
}
$h_sr_AbstractFunction1.prototype = $p;
$p.t = (function() {
  return "<function1>";
});
/** @constructor */
function $c_sr_AbstractFunction2() {
}
$p = $c_sr_AbstractFunction2.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction2;
/** @constructor */
function $h_sr_AbstractFunction2() {
}
$h_sr_AbstractFunction2.prototype = $p;
$p.t = (function() {
  return "<function2>";
});
/** @constructor */
function $c_sr_AbstractFunction3() {
}
$p = $c_sr_AbstractFunction3.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction3;
/** @constructor */
function $h_sr_AbstractFunction3() {
}
$h_sr_AbstractFunction3.prototype = $p;
$p.t = (function() {
  return "<function3>";
});
/** @constructor */
function $c_sr_IntRef(elem) {
  this.iR = 0;
  this.iR = elem;
}
$p = $c_sr_IntRef.prototype = new $h_O();
$p.constructor = $c_sr_IntRef;
/** @constructor */
function $h_sr_IntRef() {
}
$h_sr_IntRef.prototype = $p;
$p.t = (function() {
  return ("" + this.iR);
});
var $d_sr_IntRef = new $TypeData().i($c_sr_IntRef, "scala.runtime.IntRef", ({
  ha: 1,
  a: 1
}));
/** @constructor */
function $c_sr_ObjectRef(elem) {
  this.eA = null;
  this.eA = elem;
}
$p = $c_sr_ObjectRef.prototype = new $h_O();
$p.constructor = $c_sr_ObjectRef;
/** @constructor */
function $h_sr_ObjectRef() {
}
$h_sr_ObjectRef.prototype = $p;
$p.t = (function() {
  return String(this.eA);
});
var $d_sr_ObjectRef = new $TypeData().i($c_sr_ObjectRef, "scala.runtime.ObjectRef", ({
  he: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.b5 = 0;
  this.eB = 0;
  this.o5 = 0;
  this.iT = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.b5 = $f_T__hashCode__I("Seq");
  this.eB = $f_T__hashCode__I("Map");
  this.o5 = $f_T__hashCode__I("Set");
  this.iT = this.l0($m_sci_Nil$(), this.eB);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.dD = (function(x, y) {
  return this.ns($m_sr_Statics$().u(x), $m_sr_Statics$().u(y), (-889275714));
});
$p.kV = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.pu(xs, this.b5) : ((xs instanceof $c_sci_List) ? this.pC(xs, this.b5) : this.pV(xs, this.b5)));
});
$p.pI = (function(xs) {
  if (xs.g()) {
    return this.iT;
  } else {
    var accum = new $c_s_util_hashing_MurmurHash3$accum$1();
    var h = this.eB;
    xs.dz(accum);
    h = this.e(h, accum.iU);
    h = this.e(h, accum.iV);
    h = this.eO(h, accum.iW);
    return this.L(h, accum.iX);
  }
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  hv: 1,
  hu: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
/** @constructor */
function $c_s_util_hashing_MurmurHash3$accum$1() {
  this.iU = 0;
  this.iV = 0;
  this.iX = 0;
  this.iW = 0;
  this.iU = 0;
  this.iV = 0;
  this.iX = 0;
  this.iW = 1;
}
$p = $c_s_util_hashing_MurmurHash3$accum$1.prototype = new $h_O();
$p.constructor = $c_s_util_hashing_MurmurHash3$accum$1;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$accum$1() {
}
$h_s_util_hashing_MurmurHash3$accum$1.prototype = $p;
$p.t = (function() {
  return "<function2>";
});
$p.oz = (function(k, v) {
  var h = $m_s_util_hashing_MurmurHash3$().dD(k, v);
  this.iU = ((this.iU + h) | 0);
  this.iV = (this.iV ^ h);
  this.iW = Math.imul(this.iW, (1 | h));
  this.iX = ((1 + this.iX) | 0);
});
$p.ah = (function(v1, v2) {
  this.oz(v1, v2);
});
var $d_s_util_hashing_MurmurHash3$accum$1 = new $TypeData().i($c_s_util_hashing_MurmurHash3$accum$1, "scala.util.hashing.MurmurHash3$accum$1", ({
  hw: 1,
  aQ: 1
}));
/** @constructor */
function $c_Lfairweir_core_FairScheduler$() {
}
$p = $c_Lfairweir_core_FairScheduler$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_FairScheduler$;
/** @constructor */
function $h_Lfairweir_core_FairScheduler$() {
}
$h_Lfairweir_core_FairScheduler$.prototype = $p;
$p.oy = (function(limits, tenants, now_$_lo, now_$_hi) {
  if ((!(!tenants.g()))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: at least one tenant is required");
  }
  var $x_2 = tenants.gu(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((_$33$2, policy$2) => new $c_Lfairweir_core_FairScheduler$Tenant(policy$2, $m_sci_Queue$EmptyQueue$(), 0.0, 0, 0))));
  var this$6 = limits.fD;
  var $x_1 = (this$6.g() ? $m_s_None$() : new $c_s_Some($m_Lfairweir_core_TokenBucket$().kO((+this$6.a4()), limits.fB, now_$_lo, now_$_hi)));
  var this$8 = limits.fC;
  return new $c_Lfairweir_core_FairScheduler(limits, $x_2, $x_1, (this$8.g() ? $m_s_None$() : new $c_s_Some($m_Lfairweir_core_TokenBucket$().kO((+this$8.a4()), limits.fB, now_$_lo, now_$_hi))), $m_sci_Map$EmptyMap$(), 0.0, now_$_lo, now_$_hi);
});
var $d_Lfairweir_core_FairScheduler$ = new $TypeData().i($c_Lfairweir_core_FairScheduler$, "fairweir.core.FairScheduler$", ({
  cF: 1,
  a1: 1,
  ae: 1
}));
var $n_Lfairweir_core_FairScheduler$;
function $m_Lfairweir_core_FairScheduler$() {
  if ((!$n_Lfairweir_core_FairScheduler$)) {
    $n_Lfairweir_core_FairScheduler$ = new $c_Lfairweir_core_FairScheduler$();
  }
  return $n_Lfairweir_core_FairScheduler$;
}
function $s_Lfairweir_core_Rejection$__UnknownTenant__Lfairweir_core_Rejection() {
  $m_Lfairweir_core_Rejection$();
  return $t_Lfairweir_core_Rejection$__UnknownTenant;
}
function $s_Lfairweir_core_Rejection$__QueueFull__Lfairweir_core_Rejection() {
  $m_Lfairweir_core_Rejection$();
  return $t_Lfairweir_core_Rejection$__QueueFull;
}
/** @constructor */
function $c_Lfairweir_core_Rejection$() {
  $n_Lfairweir_core_Rejection$ = this;
  $t_Lfairweir_core_Rejection$__UnknownTenant = new $c_Lfairweir_core_Rejection$$anon$1("UnknownTenant", 0);
  $t_Lfairweir_core_Rejection$__QueueFull = new $c_Lfairweir_core_Rejection$$anon$1("QueueFull", 1);
  $s_Lfairweir_core_Rejection$__UnknownTenant__Lfairweir_core_Rejection();
  $s_Lfairweir_core_Rejection$__QueueFull__Lfairweir_core_Rejection();
}
$p = $c_Lfairweir_core_Rejection$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Rejection$;
/** @constructor */
function $h_Lfairweir_core_Rejection$() {
}
$h_Lfairweir_core_Rejection$.prototype = $p;
var $d_Lfairweir_core_Rejection$ = new $TypeData().i($c_Lfairweir_core_Rejection$, "fairweir.core.Rejection$", ({
  cH: 1,
  a1: 1,
  b2: 1
}));
var $n_Lfairweir_core_Rejection$;
function $m_Lfairweir_core_Rejection$() {
  if ((!$n_Lfairweir_core_Rejection$)) {
    $n_Lfairweir_core_Rejection$ = new $c_Lfairweir_core_Rejection$();
  }
  return $n_Lfairweir_core_Rejection$;
}
/** @constructor */
function $c_Lfairweir_core_TokenBucket$() {
  this.nw = 0.0;
  this.nw = 1.0E-6;
}
$p = $c_Lfairweir_core_TokenBucket$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_TokenBucket$;
/** @constructor */
function $h_Lfairweir_core_TokenBucket$() {
}
$h_Lfairweir_core_TokenBucket$.prototype = $p;
$p.kO = (function(limit, burstSeconds, now_$_lo, now_$_hi) {
  var y = ((limit * burstSeconds) / 60.0);
  var capacity = Math.max(1.0, y);
  return new $c_Lfairweir_core_TokenBucket(capacity, (limit / 60000.0), capacity, now_$_lo, now_$_hi);
});
var $d_Lfairweir_core_TokenBucket$ = new $TypeData().i($c_Lfairweir_core_TokenBucket$, "fairweir.core.TokenBucket$", ({
  cJ: 1,
  a1: 1,
  ae: 1
}));
var $n_Lfairweir_core_TokenBucket$;
function $m_Lfairweir_core_TokenBucket$() {
  if ((!$n_Lfairweir_core_TokenBucket$)) {
    $n_Lfairweir_core_TokenBucket$ = new $c_Lfairweir_core_TokenBucket$();
  }
  return $n_Lfairweir_core_TokenBucket$;
}
/** @constructor */
function $c_Lfairweir_lab_Knob$() {
  this.gC = null;
  $n_Lfairweir_lab_Knob$ = this;
  this.gC = $m_sci_Vector$().dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("quota", "Provider quota", 30000, 600000, 10000, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => _$1$2.co)), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3, v$3) => {
    var $x_12 = s$3.cF;
    var $x_11 = s$3.dc;
    var $x_10 = s$3.da;
    var $x_9 = s$3.cG;
    var $x_8 = s$3.dd;
    var $x_7 = s$3.de;
    var $x_6 = s$3.db;
    var $x_5 = s$3;
    var $x_4_$_lo = $x_5.bO;
    var $x_4_$_hi = $x_5.bP;
    var $x_3 = s$3;
    var $x_2_$_lo = $x_3.cL;
    var $x_2_$_hi = $x_3.cM;
    var $x_1 = s$3;
    return new $c_Lfairweir_sim_Scenario((v$3 | 0), $x_12, $x_11, $x_10, $x_9, $x_8, $x_7, $x_6, $x_4_$_lo, $x_4_$_hi, $x_2_$_lo, $x_2_$_hi, $x_1.cN, $x_1.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$1) => ((((v$3$1 | 0) / 1000) | 0) + "k tokens/min"))))), ($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("workers", "Batch workers", 0, 60, 1, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$2$2) => _$2$2.dc)), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3$1, v$3$2) => {
    var v$2$2 = (v$3$2 | 0);
    var $x_24 = s$3$1.co;
    var $x_23 = s$3$1.cF;
    var $x_22 = s$3$1.da;
    var $x_21 = s$3$1.cG;
    var $x_20 = s$3$1.dd;
    var $x_19 = s$3$1.de;
    var $x_18 = s$3$1.db;
    var $x_17 = s$3$1;
    var $x_16_$_lo = $x_17.bO;
    var $x_16_$_hi = $x_17.bP;
    var $x_15 = s$3$1;
    var $x_14_$_lo = $x_15.cL;
    var $x_14_$_hi = $x_15.cM;
    var $x_13 = s$3$1;
    return new $c_Lfairweir_sim_Scenario($x_24, $x_23, v$2$2, $x_22, $x_21, $x_20, $x_19, $x_18, $x_16_$_lo, $x_16_$_hi, $x_14_$_lo, $x_14_$_hi, $x_13.cN, $x_13.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$3) => {
    var v$2$3 = (v$3$3 | 0);
    return ((v$2$3 === 1) ? "1 at a time" : (v$2$3 + " at a time"));
  })))), ($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("batch", "Batch request size", 200, 6000, 100, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$3$2) => _$3$2.da)), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3$2, v$3$4) => {
    var v$2$4 = (v$3$4 | 0);
    var $x_36 = s$3$2.co;
    var $x_35 = s$3$2.cF;
    var $x_34 = s$3$2.dc;
    var $x_33 = s$3$2.cG;
    var $x_32 = s$3$2.dd;
    var $x_31 = s$3$2.de;
    var $x_30 = s$3$2.db;
    var $x_29 = s$3$2;
    var $x_28_$_lo = $x_29.bO;
    var $x_28_$_hi = $x_29.bP;
    var $x_27 = s$3$2;
    var $x_26_$_lo = $x_27.cL;
    var $x_26_$_hi = $x_27.cM;
    var $x_25 = s$3$2;
    return new $c_Lfairweir_sim_Scenario($x_36, $x_35, $x_34, v$2$4, $x_33, $x_32, $x_31, $x_30, $x_28_$_lo, $x_28_$_hi, $x_26_$_lo, $x_26_$_hi, $x_25.cN, $x_25.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$5) => (("~" + (v$3$5 | 0)) + " tokens"))))), ($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("rate", "Chat requests", 1, 60, 1, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$4$2) => _$4$2.cG)), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3$3, v$3$6) => {
    var v$2$6 = (v$3$6 | 0);
    var $x_48 = s$3$3.co;
    var $x_47 = s$3$3.cF;
    var $x_46 = s$3$3.dc;
    var $x_45 = s$3$3.da;
    var $x_44 = s$3$3.dd;
    var $x_43 = s$3$3.de;
    var $x_42 = s$3$3.db;
    var $x_41 = s$3$3;
    var $x_40_$_lo = $x_41.bO;
    var $x_40_$_hi = $x_41.bP;
    var $x_39 = s$3$3;
    var $x_38_$_lo = $x_39.cL;
    var $x_38_$_hi = $x_39.cM;
    var $x_37 = s$3$3;
    return new $c_Lfairweir_sim_Scenario($x_48, $x_47, $x_46, $x_45, v$2$6, $x_44, $x_43, $x_42, $x_40_$_lo, $x_40_$_hi, $x_38_$_lo, $x_38_$_hi, $x_37.cN, $x_37.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$7) => ((v$3$7 | 0) + " a minute"))))), ($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("chat", "Chat request size", 200, 6000, 100, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$5$2) => _$5$2.dd)), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3$4, v$3$8) => {
    var v$2$8 = (v$3$8 | 0);
    var $x_60 = s$3$4.co;
    var $x_59 = s$3$4.cF;
    var $x_58 = s$3$4.dc;
    var $x_57 = s$3$4.da;
    var $x_56 = s$3$4.cG;
    var $x_55 = s$3$4.de;
    var $x_54 = s$3$4.db;
    var $x_53 = s$3$4;
    var $x_52_$_lo = $x_53.bO;
    var $x_52_$_hi = $x_53.bP;
    var $x_51 = s$3$4;
    var $x_50_$_lo = $x_51.cL;
    var $x_50_$_hi = $x_51.cM;
    var $x_49 = s$3$4;
    return new $c_Lfairweir_sim_Scenario($x_60, $x_59, $x_58, $x_57, $x_56, v$2$8, $x_55, $x_54, $x_52_$_lo, $x_52_$_hi, $x_50_$_lo, $x_50_$_hi, $x_49.cN, $x_49.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$9) => (("~" + (v$3$9 | 0)) + " tokens"))))), ($m_Lfairweir_lab_Knob$(), new $c_Lfairweir_lab_Knob("weight", "Chat weight in fairweir", 1, 8, 1, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$6$2) => $doubleToInt(_$6$2.de))), new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((s$3$5, v$3$10) => {
    var v$2$10 = (v$3$10 | 0);
    var chatWeight$1$1 = v$2$10;
    var $x_72 = s$3$5.co;
    var $x_71 = s$3$5.cF;
    var $x_70 = s$3$5.dc;
    var $x_69 = s$3$5.da;
    var $x_68 = s$3$5.cG;
    var $x_67 = s$3$5.dd;
    var $x_66 = s$3$5.db;
    var $x_65 = s$3$5;
    var $x_64_$_lo = $x_65.bO;
    var $x_64_$_hi = $x_65.bP;
    var $x_63 = s$3$5;
    var $x_62_$_lo = $x_63.cL;
    var $x_62_$_hi = $x_63.cM;
    var $x_61 = s$3$5;
    return new $c_Lfairweir_sim_Scenario($x_72, $x_71, $x_70, $x_69, $x_68, $x_67, chatWeight$1$1, $x_66, $x_64_$_lo, $x_64_$_hi, $x_62_$_lo, $x_62_$_hi, $x_61.cN, $x_61.cO);
  })), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$11) => ((v$3$11 | 0) + " : 1")))))]));
}
$p = $c_Lfairweir_lab_Knob$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Knob$;
/** @constructor */
function $h_Lfairweir_lab_Knob$() {
}
$h_Lfairweir_lab_Knob$.prototype = $p;
$p.qy = (function(scenario) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(this.gC.aO(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((k$2) => ((k$2.cn + "=") + String(k$2.fE.l(scenario)))))), "#", "&", "");
});
$p.mW = (function(hash) {
  var xs = $m_sc_StringOps$().nm($m_sc_StringOps$().qv(hash, "#"), 38);
  var z = new $c_Lfairweir_sim_Scenario(120000, 10.0, 24, 2000, 12, 2000, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0);
  var f = ((scenario$2, pair$2) => {
    var x5 = $m_sc_StringOps$().nm(pair$2, 61);
    if ((x5 !== null)) {
      if (($m_s_Array$UnapplySeqWrapper$().kI(x5, 2) === 0)) {
        var x7 = x5.a[0];
        var x8 = x5.a[1];
        var this$10 = this.gC;
        _return: {
          var it = this$10.d();
          while (it.n()) {
            var a = it.f();
            if ((a.cn === x7)) {
              var this$12 = new $c_s_Some(a);
              break _return;
            }
          }
          var this$12 = $m_s_None$();
        }
        if (this$12.g()) {
          var change = $m_s_None$();
        } else {
          var x0 = this$12.a4();
          var this$15 = ($m_sc_StringOps$(), $m_sc_StringParsers$().pX(x8));
          if (this$15.g()) {
            var change = $m_s_None$();
          } else {
            var x0$1 = this$15.a4();
            var v$2 = (x0$1 | 0);
            var $x_1 = x0.fH;
            var that = x0.fG;
            var x$1 = ((v$2 > that) ? v$2 : that);
            var that$1 = x0.fF;
            var change = new $c_s_Some($x_1.ah(scenario$2, ((x$1 < that$1) ? x$1 : that$1)));
          }
        }
        return (change.g() ? scenario$2 : change.a4());
      }
    }
    return scenario$2;
  });
  if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  if ((xs !== null)) {
    var length = xs.a.length;
    var v = z;
    var i = 0;
    while ((i < length)) {
      var x0$2 = v;
      var x1 = i;
      var x1$1 = xs.a[x1];
      v = f(x0$2, x1$1);
      i = ((1 + i) | 0);
    }
    var $x_2 = v;
  } else {
    if ((!$isArrayOf_jl_Void(xs, 1))) {
      throw new $c_s_MatchError(xs);
    }
    var length$1 = xs.a.length;
    var v$1 = z;
    var i$1 = 0;
    while ((i$1 < length$1)) {
      var x0$3 = v$1;
      var x1$2 = xs.a[i$1];
      v$1 = f(x0$3, x1$2);
      i$1 = ((1 + i$1) | 0);
    }
    var $x_2 = v$1;
  }
  return $x_2;
});
var $d_Lfairweir_lab_Knob$ = new $TypeData().i($c_Lfairweir_lab_Knob$, "fairweir.lab.Knob$", ({
  cL: 1,
  a1: 1,
  ae: 1
}));
var $n_Lfairweir_lab_Knob$;
function $m_Lfairweir_lab_Knob$() {
  if ((!$n_Lfairweir_lab_Knob$)) {
    $n_Lfairweir_lab_Knob$ = new $c_Lfairweir_lab_Knob$();
  }
  return $n_Lfairweir_lab_Knob$;
}
/** @constructor */
function $c_Lfairweir_lab_Preset$() {
  this.ij = null;
  $n_Lfairweir_lab_Preset$ = this;
  this.ij = $m_sci_Vector$().dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [($m_Lfairweir_lab_Preset$(), new $c_Lfairweir_lab_Preset("Batch flood", new $c_Lfairweir_sim_Scenario(120000, 10.0, 24, 2000, 12, 2000, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0))), ($m_Lfairweir_lab_Preset$(), new $c_Lfairweir_lab_Preset("Flood, chat weighted 4 : 1", new $c_Lfairweir_sim_Scenario(120000, 10.0, 24, 2000, 12, 2000, 4.0, 1.0, 180000, 0, 60000, 0, 7, 0))), ($m_Lfairweir_lab_Preset$(), new $c_Lfairweir_lab_Preset("Small chat requests", new $c_Lfairweir_sim_Scenario(120000, 10.0, 24, 3000, 12, 600, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0))), ($m_Lfairweir_lab_Preset$(), new $c_Lfairweir_lab_Preset("Room for everyone", new $c_Lfairweir_sim_Scenario(240000, 10.0, 2, 2000, 12, 2000, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0))), ($m_Lfairweir_lab_Preset$(), new $c_Lfairweir_lab_Preset("Too much chat", new $c_Lfairweir_sim_Scenario(90000, 10.0, 24, 2000, 60, 2000, 1.0, 1.0, 180000, 0, 60000, 0, 7, 0)))]));
}
$p = $c_Lfairweir_lab_Preset$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Preset$;
/** @constructor */
function $h_Lfairweir_lab_Preset$() {
}
$h_Lfairweir_lab_Preset$.prototype = $p;
var $d_Lfairweir_lab_Preset$ = new $TypeData().i($c_Lfairweir_lab_Preset$, "fairweir.lab.Preset$", ({
  cN: 1,
  a1: 1,
  ae: 1
}));
var $n_Lfairweir_lab_Preset$;
function $m_Lfairweir_lab_Preset$() {
  if ((!$n_Lfairweir_lab_Preset$)) {
    $n_Lfairweir_lab_Preset$ = new $c_Lfairweir_lab_Preset$();
  }
  return $n_Lfairweir_lab_Preset$;
}
function $s_Lfairweir_sim_Simulation$Event$__Wake__Lfairweir_sim_Simulation$Event() {
  $m_Lfairweir_sim_Simulation$Event$();
  return $t_Lfairweir_sim_Simulation$Event$__Wake;
}
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event$() {
  $n_Lfairweir_sim_Simulation$Event$ = this;
  $t_Lfairweir_sim_Simulation$Event$__Wake = new $c_Lfairweir_sim_Simulation$Event$$anon$4("Wake", 3);
}
$p = $c_Lfairweir_sim_Simulation$Event$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$Event$;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event$() {
}
$h_Lfairweir_sim_Simulation$Event$.prototype = $p;
var $d_Lfairweir_sim_Simulation$Event$ = new $TypeData().i($c_Lfairweir_sim_Simulation$Event$, "fairweir.sim.Simulation$Event$", ({
  cR: 1,
  a1: 1,
  b2: 1
}));
var $n_Lfairweir_sim_Simulation$Event$;
function $m_Lfairweir_sim_Simulation$Event$() {
  if ((!$n_Lfairweir_sim_Simulation$Event$)) {
    $n_Lfairweir_sim_Simulation$Event$ = new $c_Lfairweir_sim_Simulation$Event$();
  }
  return $n_Lfairweir_sim_Simulation$Event$;
}
function $s_Lfairweir_sim_Strategy$__Direct__Lfairweir_sim_Strategy() {
  $m_Lfairweir_sim_Strategy$();
  return $t_Lfairweir_sim_Strategy$__Direct;
}
function $s_Lfairweir_sim_Strategy$__SharedQueue__Lfairweir_sim_Strategy() {
  $m_Lfairweir_sim_Strategy$();
  return $t_Lfairweir_sim_Strategy$__SharedQueue;
}
function $s_Lfairweir_sim_Strategy$__Fair__Lfairweir_sim_Strategy() {
  $m_Lfairweir_sim_Strategy$();
  return $t_Lfairweir_sim_Strategy$__Fair;
}
/** @constructor */
function $c_Lfairweir_sim_Strategy$() {
  this.l4 = null;
  $n_Lfairweir_sim_Strategy$ = this;
  $t_Lfairweir_sim_Strategy$__Direct = new $c_Lfairweir_sim_Strategy$$anon$1();
  $t_Lfairweir_sim_Strategy$__SharedQueue = new $c_Lfairweir_sim_Strategy$$anon$2();
  $t_Lfairweir_sim_Strategy$__Fair = new $c_Lfairweir_sim_Strategy$$anon$3();
  this.l4 = new ($d_Lfairweir_sim_Strategy.r().C)([$s_Lfairweir_sim_Strategy$__Direct__Lfairweir_sim_Strategy(), $s_Lfairweir_sim_Strategy$__SharedQueue__Lfairweir_sim_Strategy(), $s_Lfairweir_sim_Strategy$__Fair__Lfairweir_sim_Strategy()]);
}
$p = $c_Lfairweir_sim_Strategy$.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Strategy$;
/** @constructor */
function $h_Lfairweir_sim_Strategy$() {
}
$h_Lfairweir_sim_Strategy$.prototype = $p;
$p.qE = (function() {
  return this.l4.i();
});
var $d_Lfairweir_sim_Strategy$ = new $TypeData().i($c_Lfairweir_sim_Strategy$, "fairweir.sim.Strategy$", ({
  cU: 1,
  a1: 1,
  b2: 1
}));
var $n_Lfairweir_sim_Strategy$;
function $m_Lfairweir_sim_Strategy$() {
  if ((!$n_Lfairweir_sim_Strategy$)) {
    $n_Lfairweir_sim_Strategy$ = new $c_Lfairweir_sim_Strategy$();
  }
  return $n_Lfairweir_sim_Strategy$;
}
/** @constructor */
function $c_jl_Class($data) {
  this.P = $data;
}
$p = $c_jl_Class.prototype = new $h_O();
$p.constructor = $c_jl_Class;
/** @constructor */
function $h_jl_Class() {
}
$h_jl_Class.prototype = $p;
$p.t = (function() {
  return ((this.P.Y ? "interface " : (this.P.X ? "" : "class ")) + this.P.N);
});
var $d_jl_Class = new $TypeData().i($c_jl_Class, "java.lang.Class", ({
  d5: 1,
  a: 1,
  a6: 1
}));
class $c_jl_Error extends $c_jl_Throwable {
}
class $c_jl_Exception extends $c_jl_Throwable {
}
/** @constructor */
function $c_s_Predef$() {
  this.nO = null;
  $n_s_Predef$ = this;
  $m_sci_List$();
  this.nO = $m_sci_Map$();
}
$p = $c_s_Predef$.prototype = new $h_s_LowPriorityImplicits();
$p.constructor = $c_s_Predef$;
/** @constructor */
function $h_s_Predef$() {
}
$h_s_Predef$.prototype = $p;
$p.q7 = (function(requirement) {
  if ((!requirement)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed");
  }
});
var $d_s_Predef$ = new $TypeData().i($c_s_Predef$, "scala.Predef$", ({
  dT: 1,
  dO: 1,
  dP: 1
}));
var $n_s_Predef$;
function $m_s_Predef$() {
  if ((!$n_s_Predef$)) {
    $n_s_Predef$ = new $c_s_Predef$();
  }
  return $n_s_Predef$;
}
function $f_s_Product2__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.J();
      break;
    }
    case 1: {
      return $thiz.D();
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 1)"));
    }
  }
}
function $f_s_Product3__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.eh;
      break;
    }
    case 1: {
      return $thiz.fL;
      break;
    }
    case 2: {
      return $thiz.fM;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 2)"));
    }
  }
}
function $ct_sc_ClassTagIterableFactory$AnyIterableDelegate__sc_ClassTagIterableFactory__($thiz, delegate) {
  $thiz.hl = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_ClassTagIterableFactory$AnyIterableDelegate() {
  this.hl = null;
}
$p = $c_sc_ClassTagIterableFactory$AnyIterableDelegate.prototype = new $h_O();
$p.constructor = $c_sc_ClassTagIterableFactory$AnyIterableDelegate;
/** @constructor */
function $h_sc_ClassTagIterableFactory$AnyIterableDelegate() {
}
$h_sc_ClassTagIterableFactory$AnyIterableDelegate.prototype = $p;
$p.cc = (function() {
  return this.hl.mG($m_s_reflect_ManifestFactory$AnyManifest$());
});
$p.aM = (function(it) {
  return this.hl.mS(it, $m_s_reflect_ManifestFactory$AnyManifest$());
});
$p.X = (function() {
  return this.hl.ji($m_s_reflect_ManifestFactory$AnyManifest$());
});
function $ct_sc_IterableFactory$Delegate__sc_IterableFactory__($thiz, delegate) {
  $thiz.fO = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_IterableFactory$Delegate() {
  this.fO = null;
}
$p = $c_sc_IterableFactory$Delegate.prototype = new $h_O();
$p.constructor = $c_sc_IterableFactory$Delegate;
/** @constructor */
function $h_sc_IterableFactory$Delegate() {
}
$h_sc_IterableFactory$Delegate.prototype = $p;
$p.cc = (function() {
  return this.fO.cc();
});
$p.aM = (function(it) {
  return this.fO.aM(it);
});
$p.X = (function() {
  return this.fO.X();
});
/** @constructor */
function $c_sc_IterableOnceOps$Maximized(descriptor, f, cmp) {
  this.jF = null;
  this.lu = null;
  this.iw = null;
  this.ix = null;
  this.iy = false;
  this.jF = f;
  this.lu = cmp;
  this.iw = null;
  this.ix = null;
  this.iy = false;
}
$p = $c_sc_IterableOnceOps$Maximized.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sc_IterableOnceOps$Maximized;
/** @constructor */
function $h_sc_IterableOnceOps$Maximized() {
}
$h_sc_IterableOnceOps$Maximized.prototype = $p;
$p.qz = (function() {
  return (this.iy ? new $c_s_Some(this.iw) : $m_s_None$());
});
$p.mr = (function(m, a) {
  if (m.iy) {
    var fa = this.jF.l(a);
    if ((!(!this.lu.ah(fa, this.ix)))) {
      this.ix = fa;
      this.iw = a;
    }
    return m;
  } else {
    m.iy = true;
    m.iw = a;
    m.ix = this.jF.l(a);
    return m;
  }
});
$p.ah = (function(v1, v2) {
  return this.mr(v1, v2);
});
var $d_sc_IterableOnceOps$Maximized = new $TypeData().i($c_sc_IterableOnceOps$Maximized, "scala.collection.IterableOnceOps$Maximized", ({
  eb: 1,
  cA: 1,
  aQ: 1
}));
function $f_sc_IterableOps__sizeCompare__I__I($thiz, otherSize) {
  if ((otherSize < 0)) {
    return 1;
  } else {
    var known = $thiz.q();
    if ((known >= 0)) {
      return ((((known > otherSize) | 0) - ((known < otherSize) | 0)) | 0);
    } else {
      var i = 0;
      var it = $thiz.d();
      while (it.n()) {
        if ((i === otherSize)) {
          return 1;
        }
        it.f();
        i = ((1 + i) | 0);
      }
      return ((i - otherSize) | 0);
    }
  }
}
function $f_sc_IterableOps__concat__sc_IterableOnce__O($thiz, suffix) {
  return $thiz.aN().aM(($is_sc_Iterable(suffix) ? new $c_sc_View$Concat($thiz, suffix) : $thiz.d().eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => suffix.d())))));
}
function $f_sc_Iterator__concat__F0__sc_Iterator($thiz, xs) {
  return new $c_sc_Iterator$ConcatIterator($thiz).eK(xs);
}
function $f_sc_Iterator__sliceIterator__I__I__sc_Iterator($thiz, from, until) {
  var lo = ((from > 0) ? from : 0);
  var rest = ((until < 0) ? (-1) : ((until <= lo) ? 0 : ((until - lo) | 0)));
  return ((rest === 0) ? $m_sc_Iterator$().C : new $c_sc_Iterator$SliceIterator($thiz, lo, rest));
}
function $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz, that) {
  var those = that.d();
  while ($thiz.n()) {
    if ((!those.n())) {
      return false;
    }
    if ((!$m_sr_BoxesRunTime$().o($thiz.f(), those.f()))) {
      return false;
    }
  }
  return (!those.n());
}
/** @constructor */
function $c_sc_Iterator$() {
  this.C = null;
  $n_sc_Iterator$ = this;
  this.C = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
$p.X = (function() {
  return new $c_sc_Iterator$$anon$21();
});
$p.aM = (function(source) {
  return source.d();
});
$p.cc = (function() {
  return this.C;
});
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  ec: 1,
  a: 1,
  G: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
function $ct_sc_MapFactory$Delegate__sc_MapFactory__($thiz, delegate) {
  $thiz.hq = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_MapFactory$Delegate() {
  this.hq = null;
}
$p = $c_sc_MapFactory$Delegate.prototype = new $h_O();
$p.constructor = $c_sc_MapFactory$Delegate;
/** @constructor */
function $h_sc_MapFactory$Delegate() {
}
$h_sc_MapFactory$Delegate.prototype = $p;
$p.aM = (function(it) {
  return this.hq.aM(it);
});
$p.X = (function() {
  return this.hq.X();
});
/** @constructor */
function $c_sc_View$() {
}
$p = $c_sc_View$.prototype = new $h_O();
$p.constructor = $c_sc_View$;
/** @constructor */
function $h_sc_View$() {
}
$h_sc_View$.prototype = $p;
$p.mU = (function(it) {
  return ($is_sc_View(it) ? it : ($is_sc_Iterable(it) ? new $c_sc_View$$anon$1(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(((it$2) => (() => it$2.d()))(it))) : $ct_sc_SeqView$Id__sc_SeqOps__(new $c_sc_SeqView$Id(), $m_sci_LazyList$().kx(it))));
});
$p.X = (function() {
  return new $c_scm_Builder$$anon$1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((it$2) => this.mU(it$2))), ($m_scm_ArrayBuffer$(), new $c_scm_ArrayBuffer$$anon$1()));
});
$p.aM = (function(source) {
  return this.mU(source);
});
$p.cc = (function() {
  return $m_sc_View$Empty$();
});
var $d_sc_View$ = new $TypeData().i($c_sc_View$, "scala.collection.View$", ({
  ez: 1,
  a: 1,
  G: 1
}));
var $n_sc_View$;
function $m_sc_View$() {
  if ((!$n_sc_View$)) {
    $n_sc_View$ = new $c_sc_View$();
  }
  return $n_sc_View$;
}
/** @constructor */
function $c_sci_BitmapIndexedMapNode(dataMap, nodeMap, content, originalHashes, size, cachedJavaKeySetHashCode) {
  this.K = 0;
  this.V = 0;
  this.ao = null;
  this.bG = null;
  this.b7 = 0;
  this.bS = 0;
  this.K = dataMap;
  this.V = nodeMap;
  this.ao = content;
  this.bG = originalHashes;
  this.b7 = size;
  this.bS = cachedJavaKeySetHashCode;
}
$p = $c_sci_BitmapIndexedMapNode.prototype = new $h_sci_MapNode();
$p.constructor = $c_sci_BitmapIndexedMapNode;
/** @constructor */
function $h_sci_BitmapIndexedMapNode() {
}
$h_sci_BitmapIndexedMapNode.prototype = $p;
$p.an = (function() {
  return this.b7;
});
$p.ea = (function() {
  return this.bS;
});
$p.cz = (function(index) {
  return this.ao.a[(index << 1)];
});
$p.cm = (function(index) {
  return this.ao.a[((1 + (index << 1)) | 0)];
});
$p.kA = (function(index) {
  return $ct_T2__O__O__(new $c_T2(), this.ao.a[(index << 1)], this.ao.a[((1 + (index << 1)) | 0)]);
});
$p.eN = (function(index) {
  return this.bG.a[index];
});
$p.cR = (function(index) {
  return this.ao.a[((((this.ao.a.length - 1) | 0) - index) | 0)];
});
$p.kl = (function(key, originalHash, keyHash, shift) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    if ($m_sr_BoxesRunTime$().o(key, this.cz(index))) {
      return this.cm(index);
    } else {
      throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
    }
  } else if (((this.V & bitpos) !== 0)) {
    return this.cR($m_sci_Node$().cS(this.V, mask, bitpos)).kl(key, originalHash, keyHash, ((5 + shift) | 0));
  } else {
    throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
  }
});
$p.je = (function(key, originalHash, keyHash, shift) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    return ($m_sr_BoxesRunTime$().o(key, this.cz(index)) ? new $c_s_Some(this.cm(index)) : $m_s_None$());
  } else {
    return (((this.V & bitpos) !== 0) ? this.cR($m_sci_Node$().cS(this.V, mask, bitpos)).je(key, originalHash, keyHash, ((5 + shift) | 0)) : $m_s_None$());
  }
});
$p.kz = (function(key, originalHash, keyHash, shift, f) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    return ($m_sr_BoxesRunTime$().o(key, this.cz(index)) ? this.cm(index) : f.b6());
  } else {
    return (((this.V & bitpos) !== 0) ? this.cR($m_sci_Node$().cS(this.V, mask, bitpos)).kz(key, originalHash, keyHash, ((5 + shift) | 0), f) : f.b6());
  }
});
$p.j8 = (function(key, originalHash, keyHash, shift) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    return ((this.bG.a[index] === originalHash) && $m_sr_BoxesRunTime$().o(key, this.cz(index)));
  } else {
    return (((this.V & bitpos) !== 0) && this.cR($m_sci_Node$().cS(this.V, mask, bitpos)).j8(key, originalHash, keyHash, ((5 + shift) | 0)));
  }
});
$p.nu = (function(key, value, originalHash, keyHash, shift, replaceValue) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    var key0 = this.cz(index);
    var key0UnimprovedHash = this.eN(index);
    if (((key0UnimprovedHash === originalHash) && $m_sr_BoxesRunTime$().o(key0, key))) {
      if (replaceValue) {
        var value0 = this.cm(index);
        return ((Object.is(key0, key) && Object.is(value0, value)) ? this : this.oR(bitpos, key, value));
      } else {
        return this;
      }
    } else {
      var value0$2 = this.cm(index);
      var key0Hash = $m_sc_Hashing$().cA(key0UnimprovedHash);
      return this.oO(bitpos, key0Hash, this.kK(key0, value0$2, key0UnimprovedHash, key0Hash, key, value, originalHash, keyHash, ((5 + shift) | 0)));
    }
  } else if (((this.V & bitpos) !== 0)) {
    var index$2 = $m_sci_Node$().cS(this.V, mask, bitpos);
    var subNode = this.cR(index$2);
    var subNodeNew$2 = subNode.nv(key, value, originalHash, keyHash, ((5 + shift) | 0), replaceValue);
    return ((subNodeNew$2 === subNode) ? this : this.mx(bitpos, subNode, subNodeNew$2));
  } else {
    return this.oN(bitpos, key, originalHash, keyHash, value);
  }
});
$p.n6 = (function(key, originalHash, keyHash, shift) {
  var mask = $m_sci_Node$().dR(keyHash, shift);
  var bitpos = $m_sci_Node$().dy(mask);
  if (((this.K & bitpos) !== 0)) {
    var index = $m_sci_Node$().cS(this.K, mask, bitpos);
    if ($m_sr_BoxesRunTime$().o(this.cz(index), key)) {
      if ((($m_jl_Integer$().cb(this.K) === 2) && ($m_jl_Integer$().cb(this.V) === 0))) {
        var newDataMap = ((shift === 0) ? (this.K ^ bitpos) : $m_sci_Node$().dy($m_sci_Node$().dR(keyHash, 0)));
        if ((index === 0)) {
          var xs = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [this.cz(1), this.cm(1)]);
          var array$1 = new $ac_O(xs.k());
          var iterator = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs));
          var i$2 = 0;
          while ((iterator.bE > 0)) {
            array$1.a[i$2] = iterator.f();
            i$2 = ((1 + i$2) | 0);
          }
          return new $c_sci_BitmapIndexedMapNode(newDataMap, 0, array$1, new $ac_I(new Int32Array([this.bG.a[1]])), 1, $m_sc_Hashing$().cA(this.eN(1)));
        } else {
          var xs$1 = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [this.cz(0), this.cm(0)]);
          var array$3 = new $ac_O(xs$1.k());
          var iterator$1 = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs$1));
          var i$3 = 0;
          while ((iterator$1.bE > 0)) {
            array$3.a[i$3] = iterator$1.f();
            i$3 = ((1 + i$3) | 0);
          }
          return new $c_sci_BitmapIndexedMapNode(newDataMap, 0, array$3, new $ac_I(new Int32Array([this.bG.a[0]])), 1, $m_sc_Hashing$().cA(this.eN(0)));
        }
      } else {
        return this.oQ(bitpos, keyHash);
      }
    } else {
      return this;
    }
  } else if (((this.V & bitpos) !== 0)) {
    var index$2 = $m_sci_Node$().cS(this.V, mask, bitpos);
    var subNode = this.cR(index$2);
    var subNodeNew = subNode.n7(key, originalHash, keyHash, ((5 + shift) | 0));
    if ((subNodeNew === subNode)) {
      return this;
    }
    var subNodeNewSize = subNodeNew.an();
    return ((subNodeNewSize === 1) ? ((this.b7 === subNode.an()) ? subNodeNew : this.oP(bitpos, subNode, subNodeNew)) : ((subNodeNewSize > 1) ? this.mx(bitpos, subNode, subNodeNew) : this));
  } else {
    return this;
  }
});
$p.kK = (function(key0, value0, originalHash0, keyHash0, key1, value1, originalHash1, keyHash1, shift) {
  if ((shift >= 32)) {
    return new $c_sci_HashCollisionMapNode(originalHash0, keyHash0, $m_sci_Vector$().dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [$ct_T2__O__O__(new $c_T2(), key0, value0), $ct_T2__O__O__(new $c_T2(), key1, value1)])));
  } else {
    var mask0 = $m_sci_Node$().dR(keyHash0, shift);
    var mask1 = $m_sci_Node$().dR(keyHash1, shift);
    var newCachedHash = ((keyHash0 + keyHash1) | 0);
    if ((mask0 !== mask1)) {
      var dataMap = ($m_sci_Node$().dy(mask0) | $m_sci_Node$().dy(mask1));
      if ((mask0 < mask1)) {
        var xs = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [key0, value0, key1, value1]);
        var array$2 = new $ac_O(xs.k());
        var iterator = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs));
        var i = 0;
        while ((iterator.bE > 0)) {
          array$2.a[i] = iterator.f();
          i = ((1 + i) | 0);
        }
        return new $c_sci_BitmapIndexedMapNode(dataMap, 0, array$2, new $ac_I(new Int32Array([originalHash0, originalHash1])), 2, newCachedHash);
      } else {
        var xs$1 = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [key1, value1, key0, value0]);
        var array$4 = new $ac_O(xs$1.k());
        var iterator$1 = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs$1));
        var i$1 = 0;
        while ((iterator$1.bE > 0)) {
          array$4.a[i$1] = iterator$1.f();
          i$1 = ((1 + i$1) | 0);
        }
        return new $c_sci_BitmapIndexedMapNode(dataMap, 0, array$4, new $ac_I(new Int32Array([originalHash1, originalHash0])), 2, newCachedHash);
      }
    } else {
      var nodeMap = $m_sci_Node$().dy(mask0);
      var node = this.kK(key0, value0, originalHash0, keyHash0, key1, value1, originalHash1, keyHash1, ((5 + shift) | 0));
      var xs$2 = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [node]);
      var array$6 = new $ac_O(xs$2.k());
      var iterator$2 = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs$2));
      var i$2 = 0;
      while ((iterator$2.bE > 0)) {
        array$6.a[i$2] = iterator$2.f();
        i$2 = ((1 + i$2) | 0);
      }
      return new $c_sci_BitmapIndexedMapNode(0, nodeMap, array$6, $m_s_Array$EmptyArrays$().jA, node.an(), node.ea());
    }
  }
});
$p.kC = (function() {
  return (this.V !== 0);
});
$p.kM = (function() {
  return $m_jl_Integer$().cb(this.V);
});
$p.jg = (function() {
  return (this.K !== 0);
});
$p.kN = (function() {
  return $m_jl_Integer$().cb(this.K);
});
$p.gm = (function(bitpos) {
  return $m_jl_Integer$().cb((this.K & ((bitpos - 1) | 0)));
});
$p.jj = (function(bitpos) {
  return $m_jl_Integer$().cb((this.V & ((bitpos - 1) | 0)));
});
$p.oR = (function(bitpos, newKey, newValue) {
  var dataIx = this.gm(bitpos);
  var idx = (dataIx << 1);
  var src = this.ao;
  var dst = new $ac_O(src.a.length);
  var length = src.a.length;
  src.r(0, dst, 0, length);
  dst.a[((1 + idx) | 0)] = newValue;
  return new $c_sci_BitmapIndexedMapNode(this.K, this.V, dst, this.bG, this.b7, this.bS);
});
$p.mx = (function(bitpos, oldNode, newNode) {
  var idx = ((((this.ao.a.length - 1) | 0) - this.jj(bitpos)) | 0);
  var src = this.ao;
  var dst = new $ac_O(src.a.length);
  var length = src.a.length;
  src.r(0, dst, 0, length);
  dst.a[idx] = newNode;
  return new $c_sci_BitmapIndexedMapNode(this.K, this.V, dst, this.bG, ((((this.b7 - oldNode.an()) | 0) + newNode.an()) | 0), ((((this.bS - oldNode.ea()) | 0) + newNode.ea()) | 0));
});
$p.oN = (function(bitpos, key, originalHash, keyHash, value) {
  var dataIx = this.gm(bitpos);
  var idx = (dataIx << 1);
  var src = this.ao;
  var dst = new $ac_O(((2 + src.a.length) | 0));
  src.r(0, dst, 0, idx);
  dst.a[idx] = key;
  dst.a[((1 + idx) | 0)] = value;
  var destPos = ((2 + idx) | 0);
  var length = ((src.a.length - idx) | 0);
  src.r(idx, dst, destPos, length);
  var dstHashes = this.mY(this.bG, dataIx, originalHash);
  return new $c_sci_BitmapIndexedMapNode((this.K | bitpos), this.V, dst, dstHashes, ((1 + this.b7) | 0), ((this.bS + keyHash) | 0));
});
$p.oQ = (function(bitpos, keyHash) {
  var dataIx = this.gm(bitpos);
  var idx = (dataIx << 1);
  var src = this.ao;
  var dst = new $ac_O(((src.a.length - 2) | 0));
  src.r(0, dst, 0, idx);
  var srcPos = ((2 + idx) | 0);
  var length = ((((src.a.length - idx) | 0) - 2) | 0);
  src.r(srcPos, dst, idx, length);
  var dstHashes = this.kP(this.bG, dataIx);
  return new $c_sci_BitmapIndexedMapNode((this.K ^ bitpos), this.V, dst, dstHashes, ((this.b7 - 1) | 0), ((this.bS - keyHash) | 0));
});
$p.pJ = (function(bitpos, keyHash, node) {
  var dataIx = this.gm(bitpos);
  var idxOld = (dataIx << 1);
  var idxNew = ((((this.ao.a.length - 2) | 0) - this.jj(bitpos)) | 0);
  var src = this.ao;
  var dst = new $ac_O(((src.a.length - 1) | 0));
  src.r(0, dst, 0, idxOld);
  var srcPos = ((2 + idxOld) | 0);
  var length = ((idxNew - idxOld) | 0);
  src.r(srcPos, dst, idxOld, length);
  dst.a[idxNew] = node;
  var srcPos$1 = ((2 + idxNew) | 0);
  var destPos = ((1 + idxNew) | 0);
  var length$1 = ((((src.a.length - idxNew) | 0) - 2) | 0);
  src.r(srcPos$1, dst, destPos, length$1);
  var dstHashes = this.kP(this.bG, dataIx);
  this.K = (this.K ^ bitpos);
  this.V = (this.V | bitpos);
  this.ao = dst;
  this.bG = dstHashes;
  this.b7 = ((((this.b7 - 1) | 0) + node.an()) | 0);
  this.bS = ((((this.bS - keyHash) | 0) + node.ea()) | 0);
  return this;
});
$p.oO = (function(bitpos, keyHash, node) {
  var dataIx = this.gm(bitpos);
  var idxOld = (dataIx << 1);
  var idxNew = ((((this.ao.a.length - 2) | 0) - this.jj(bitpos)) | 0);
  var src = this.ao;
  var dst = new $ac_O(((src.a.length - 1) | 0));
  src.r(0, dst, 0, idxOld);
  var srcPos = ((2 + idxOld) | 0);
  var length = ((idxNew - idxOld) | 0);
  src.r(srcPos, dst, idxOld, length);
  dst.a[idxNew] = node;
  var srcPos$1 = ((2 + idxNew) | 0);
  var destPos = ((1 + idxNew) | 0);
  var length$1 = ((((src.a.length - idxNew) | 0) - 2) | 0);
  src.r(srcPos$1, dst, destPos, length$1);
  var dstHashes = this.kP(this.bG, dataIx);
  return new $c_sci_BitmapIndexedMapNode((this.K ^ bitpos), (this.V | bitpos), dst, dstHashes, ((((this.b7 - 1) | 0) + node.an()) | 0), ((((this.bS - keyHash) | 0) + node.ea()) | 0));
});
$p.oP = (function(bitpos, oldNode, node) {
  var idxOld = ((((this.ao.a.length - 1) | 0) - this.jj(bitpos)) | 0);
  var dataIxNew = this.gm(bitpos);
  var idxNew = (dataIxNew << 1);
  var key = node.cz(0);
  var value = node.cm(0);
  var src = this.ao;
  var dst = new $ac_O(((1 + src.a.length) | 0));
  src.r(0, dst, 0, idxNew);
  dst.a[idxNew] = key;
  dst.a[((1 + idxNew) | 0)] = value;
  var destPos = ((2 + idxNew) | 0);
  var length = ((idxOld - idxNew) | 0);
  src.r(idxNew, dst, destPos, length);
  var srcPos = ((1 + idxOld) | 0);
  var destPos$1 = ((2 + idxOld) | 0);
  var length$1 = ((((src.a.length - idxOld) | 0) - 1) | 0);
  src.r(srcPos, dst, destPos$1, length$1);
  var hash = node.eN(0);
  var dstHashes = this.mY(this.bG, dataIxNew, hash);
  return new $c_sci_BitmapIndexedMapNode((this.K | bitpos), (this.V ^ bitpos), dst, dstHashes, ((1 + ((this.b7 - oldNode.an()) | 0)) | 0), ((((this.bS - oldNode.ea()) | 0) + node.ea()) | 0));
});
$p.aX = (function(f) {
  var iN = $m_jl_Integer$().cb(this.K);
  var i$1 = 0;
  while ((i$1 < iN)) {
    f.l(this.kA(i$1));
    i$1 = ((1 + i$1) | 0);
  }
  var jN = $m_jl_Integer$().cb(this.V);
  var j = 0;
  while ((j < jN)) {
    this.cR(j).aX(f);
    j = ((1 + j) | 0);
  }
});
$p.dz = (function(f) {
  var iN = $m_jl_Integer$().cb(this.K);
  var i$1 = 0;
  while ((i$1 < iN)) {
    f.ah(this.cz(i$1), this.cm(i$1));
    i$1 = ((1 + i$1) | 0);
  }
  var jN = $m_jl_Integer$().cb(this.V);
  var j = 0;
  while ((j < jN)) {
    this.cR(j).dz(f);
    j = ((1 + j) | 0);
  }
});
$p.kw = (function(f) {
  var i = 0;
  var iN = $m_jl_Integer$().cb(this.K);
  while ((i < iN)) {
    f.mq(this.cz(i), this.cm(i), this.eN(i));
    i = ((1 + i) | 0);
  }
  var jN = $m_jl_Integer$().cb(this.V);
  var j = 0;
  while ((j < jN)) {
    this.cR(j).kw(f);
    j = ((1 + j) | 0);
  }
});
$p.nq = (function(f) {
  var newContent = null;
  var iN = $m_jl_Integer$().cb(this.K);
  var jN = $m_jl_Integer$().cb(this.V);
  var newContentLength = this.ao.a.length;
  var i$2 = 0;
  while ((i$2 < iN)) {
    var key = this.cz(i$2);
    var value = this.cm(i$2);
    var newValue = f.ah(key, value);
    if ((newContent === null)) {
      if ((!Object.is(newValue, value))) {
        newContent = this.ao.i();
        newContent.a[((1 + (i$2 << 1)) | 0)] = newValue;
      }
    } else {
      newContent.a[((1 + (i$2 << 1)) | 0)] = newValue;
    }
    i$2 = ((1 + i$2) | 0);
  }
  var j = 0;
  while ((j < jN)) {
    var node = this.cR(j);
    var newNode = node.nr(f);
    if ((newContent === null)) {
      if ((newNode !== node)) {
        newContent = this.ao.i();
        newContent.a[((((newContentLength - j) | 0) - 1) | 0)] = newNode;
      }
    } else {
      newContent.a[((((newContentLength - j) | 0) - 1) | 0)] = newNode;
    }
    j = ((1 + j) | 0);
  }
  return ((newContent === null) ? this : new $c_sci_BitmapIndexedMapNode(this.K, this.V, newContent, this.bG, this.b7, this.bS));
});
$p.m = (function(that) {
  if ((that instanceof $c_sci_BitmapIndexedMapNode)) {
    if ((this === that)) {
      return true;
    } else if ((((((this.bS === that.bS) && (this.V === that.V)) && (this.K === that.K)) && (this.b7 === that.b7)) && $m_ju_Arrays$().ks(this.bG, that.bG))) {
      var a1 = this.ao;
      var a2 = that.ao;
      var length = this.ao.a.length;
      if ((a1 === a2)) {
        return true;
      } else {
        var isEqual = true;
        var i = 0;
        while ((isEqual && (i < length))) {
          isEqual = $m_sr_BoxesRunTime$().o(a1.a[i], a2.a[i]);
          i = ((1 + i) | 0);
        }
        return isEqual;
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.p = (function() {
  throw new $c_jl_UnsupportedOperationException("Trie nodes do not support hashing.");
});
$p.t = (function() {
  var i = $systemIdentityHashCode(this);
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.mv = (function() {
  var this$1 = this.ao;
  var contentClone = this$1.i();
  var contentLength = contentClone.a.length;
  var i$1 = ($m_jl_Integer$().cb(this.K) << 1);
  while ((i$1 < contentLength)) {
    contentClone.a[i$1] = contentClone.a[i$1].mw();
    i$1 = ((1 + i$1) | 0);
  }
  return new $c_sci_BitmapIndexedMapNode(this.K, this.V, contentClone, this.bG.i(), this.b7, this.bS);
});
$p.ky = (function(index) {
  return this.cR(index);
});
$p.nv = (function(key, value, originalHash, hash, shift, replaceValue) {
  return this.nu(key, value, originalHash, hash, shift, replaceValue);
});
$p.n7 = (function(key, originalHash, hash, shift) {
  return this.n6(key, originalHash, hash, shift);
});
$p.nr = (function(f) {
  return this.nq(f);
});
$p.mw = (function() {
  return this.mv();
});
function $isArrayOf_sci_BitmapIndexedMapNode(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bT)));
}
var $d_sci_BitmapIndexedMapNode = new $TypeData().i($c_sci_BitmapIndexedMapNode, "scala.collection.immutable.BitmapIndexedMapNode", ({
  bT: 1,
  c4: 1,
  aY: 1
}));
/** @constructor */
function $c_sci_HashCollisionMapNode(originalHash, hash, content) {
  this.hv = 0;
  this.en = 0;
  this.av = null;
  this.hv = originalHash;
  this.en = hash;
  this.av = content;
  $m_s_Predef$().q7((this.av.k() >= 2));
}
$p = $c_sci_HashCollisionMapNode.prototype = new $h_sci_MapNode();
$p.constructor = $c_sci_HashCollisionMapNode;
/** @constructor */
function $h_sci_HashCollisionMapNode() {
}
$h_sci_HashCollisionMapNode.prototype = $p;
$p.h0 = (function(key) {
  var iter = this.av.d();
  var i = 0;
  while (iter.n()) {
    if ($m_sr_BoxesRunTime$().o(iter.f().J(), key)) {
      return i;
    }
    i = ((1 + i) | 0);
  }
  return (-1);
});
$p.an = (function() {
  return this.av.k();
});
$p.kl = (function(key, originalHash, hash, shift) {
  var this$1 = this.je(key, originalHash, hash, shift);
  return (this$1.g() ? $m_sc_Iterator$().C.f() : this$1.a4());
});
$p.je = (function(key, originalHash, hash, shift) {
  if ((this.en === hash)) {
    var index = this.h0(key);
    return ((index >= 0) ? new $c_s_Some(this.av.s(index).D()) : $m_s_None$());
  } else {
    return $m_s_None$();
  }
});
$p.kz = (function(key, originalHash, hash, shift, f) {
  if ((this.en === hash)) {
    var x36 = this.h0(key);
    if ((x36 === (-1))) {
      return f.b6();
    }
    return this.av.s(x36).D();
  } else {
    return f.b6();
  }
});
$p.j8 = (function(key, originalHash, hash, shift) {
  return ((this.en === hash) && (this.h0(key) >= 0));
});
$p.nv = (function(key, value, originalHash, hash, shift, replaceValue) {
  var index = this.h0(key);
  return ((index >= 0) ? (replaceValue ? (Object.is(this.av.s(index).D(), value) ? this : new $c_sci_HashCollisionMapNode(originalHash, hash, this.av.fy(index, $ct_T2__O__O__(new $c_T2(), key, value)))) : this) : new $c_sci_HashCollisionMapNode(originalHash, hash, this.av.ca($ct_T2__O__O__(new $c_T2(), key, value))));
});
$p.n7 = (function(key, originalHash, hash, shift) {
  if ((!this.j8(key, originalHash, hash, shift))) {
    return this;
  } else {
    var updatedContent = this.av.eM(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((keyValuePair$2) => $m_sr_BoxesRunTime$().o(keyValuePair$2.J(), key))), true);
    if ((updatedContent.k() === 1)) {
      var x37 = updatedContent.s(0);
      x37.J();
      x37.D();
      var \u03b48$ = x37;
      var k$2 = \u03b48$.J();
      var v$2 = \u03b48$.D();
      var $x_1 = $m_sci_Node$().dy($m_sci_Node$().dR(hash, 0));
      var xs = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [k$2, v$2]);
      var array$1 = new $ac_O(xs.k());
      var iterator = $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(xs));
      var i = 0;
      while ((iterator.bE > 0)) {
        array$1.a[i] = iterator.f();
        i = ((1 + i) | 0);
      }
      return new $c_sci_BitmapIndexedMapNode($x_1, 0, array$1, new $ac_I(new Int32Array([originalHash])), 1, hash);
    } else {
      return new $c_sci_HashCollisionMapNode(originalHash, hash, updatedContent);
    }
  }
});
$p.kC = (function() {
  return false;
});
$p.kM = (function() {
  return 0;
});
$p.cR = (function(index) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), "No sub-nodes present in hash-collision leaf node.");
});
$p.jg = (function() {
  return true;
});
$p.kN = (function() {
  return this.av.k();
});
$p.cz = (function(index) {
  return this.av.s(index).J();
});
$p.cm = (function(index) {
  return this.av.s(index).D();
});
$p.kA = (function(index) {
  return this.av.s(index);
});
$p.eN = (function(index) {
  return this.hv;
});
$p.aX = (function(f) {
  this.av.aX(f);
});
$p.dz = (function(f) {
  this.av.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    var k = x$1$2.J();
    var v = x$1$2.D();
    return f.ah(k, v);
  })));
});
$p.kw = (function(f) {
  var iter = this.av.d();
  while (iter.n()) {
    var next = iter.f();
    f.mq(next.J(), next.D(), this.hv);
  }
});
$p.qA = (function(f) {
  $m_sci_Vector$();
  var newContent = new $c_sci_VectorBuilder();
  var contentIter = this.av.d();
  var anyChanges = false;
  while (contentIter.n()) {
    var x44 = contentIter.f();
    x44.J();
    x44.D();
    var \u03b410$ = x44;
    var k$2 = \u03b410$.J();
    var v$2 = \u03b410$.D();
    var newValue = f.ah(k$2, v$2);
    newContent.gW($ct_T2__O__O__(new $c_T2(), k$2, newValue));
    anyChanges = (anyChanges || (!Object.is(v$2, newValue)));
  }
  return (anyChanges ? new $c_sci_HashCollisionMapNode(this.hv, this.en, newContent.eR()) : this);
});
$p.m = (function(that) {
  if ((that instanceof $c_sci_HashCollisionMapNode)) {
    if ((this === that)) {
      return true;
    } else if (((this.en === that.en) && (this.av.k() === that.av.k()))) {
      var iter = this.av.d();
      while (iter.n()) {
        var x47 = iter.f();
        x47.J();
        x47.D();
        var \u03b412$ = x47;
        var key$2 = \u03b412$.J();
        var value$2 = \u03b412$.D();
        var index = that.h0(key$2);
        if (((index < 0) || (!$m_sr_BoxesRunTime$().o(value$2, that.av.s(index).D())))) {
          return false;
        }
      }
      return true;
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.p = (function() {
  throw new $c_jl_UnsupportedOperationException("Trie nodes do not support hashing.");
});
$p.t = (function() {
  var i = $systemIdentityHashCode(this);
  return (($objectClassName(this) + "@") + (i >>> 0.0).toString(16));
});
$p.ea = (function() {
  return Math.imul(this.av.k(), this.en);
});
$p.ky = (function(index) {
  return this.cR(index);
});
$p.nr = (function(f) {
  return this.qA(f);
});
$p.mw = (function() {
  return new $c_sci_HashCollisionMapNode(this.hv, this.en, this.av);
});
function $isArrayOf_sci_HashCollisionMapNode(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bU)));
}
var $d_sci_HashCollisionMapNode = new $TypeData().i($c_sci_HashCollisionMapNode, "scala.collection.immutable.HashCollisionMapNode", ({
  bU: 1,
  c4: 1,
  aY: 1
}));
/** @constructor */
function $c_sci_HashMap$() {
  this.jO = null;
  $n_sci_HashMap$ = this;
  this.jO = new $c_sci_HashMap($m_sci_MapNode$().lQ);
}
$p = $c_sci_HashMap$.prototype = new $h_O();
$p.constructor = $c_sci_HashMap$;
/** @constructor */
function $h_sci_HashMap$() {
}
$h_sci_HashMap$.prototype = $p;
$p.pf = (function(source) {
  return ((source instanceof $c_sci_HashMap) ? source : new $c_sci_HashMapBuilder().kj(source).kQ());
});
$p.aM = (function(it) {
  return this.pf(it);
});
$p.X = (function() {
  return new $c_sci_HashMapBuilder();
});
var $d_sci_HashMap$ = new $TypeData().i($c_sci_HashMap$, "scala.collection.immutable.HashMap$", ({
  eH: 1,
  a: 1,
  ay: 1
}));
var $n_sci_HashMap$;
function $m_sci_HashMap$() {
  if ((!$n_sci_HashMap$)) {
    $n_sci_HashMap$ = new $c_sci_HashMap$();
  }
  return $n_sci_HashMap$;
}
/** @constructor */
function $c_sci_Map$() {
}
$p = $c_sci_Map$.prototype = new $h_O();
$p.constructor = $c_sci_Map$;
/** @constructor */
function $h_sci_Map$() {
}
$h_sci_Map$.prototype = $p;
$p.jd = (function(it) {
  if ($is_sci_Iterable(it)) {
    if (it.g()) {
      return $m_sci_Map$EmptyMap$();
    }
  }
  if ((it instanceof $c_sci_HashMap)) {
    return it;
  }
  if ((it instanceof $c_sci_Map$Map1)) {
    return it;
  }
  if ((it instanceof $c_sci_Map$Map2)) {
    return it;
  }
  if ((it instanceof $c_sci_Map$Map3)) {
    return it;
  }
  if ((it instanceof $c_sci_Map$Map4)) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  if (false) {
    return it;
  }
  return new $c_sci_MapBuilderImpl().mh(it).n8();
});
$p.X = (function() {
  return new $c_sci_MapBuilderImpl();
});
$p.aM = (function(it) {
  return this.jd(it);
});
var $d_sci_Map$ = new $TypeData().i($c_sci_Map$, "scala.collection.immutable.Map$", ({
  eW: 1,
  a: 1,
  ay: 1
}));
var $n_sci_Map$;
function $m_sci_Map$() {
  if ((!$n_sci_Map$)) {
    $n_sci_Map$ = new $c_sci_Map$();
  }
  return $n_sci_Map$;
}
function $f_scm_Builder__sizeHint__sc_IterableOnce__I__V($thiz, coll, delta) {
  var x1 = coll.q();
  if ((x1 === (-1))) {
    return (void 0);
  }
  var that = ((x1 + delta) | 0);
  $thiz.bj(((that < 0) ? 0 : that));
}
/** @constructor */
function $c_scm_HashMap$() {
}
$p = $c_scm_HashMap$.prototype = new $h_O();
$p.constructor = $c_scm_HashMap$;
/** @constructor */
function $h_scm_HashMap$() {
}
$h_scm_HashMap$.prototype = $p;
$p.pk = (function(it) {
  var k = it.q();
  return $ct_scm_HashMap__I__D__(new $c_scm_HashMap(), ((k > 0) ? $doubleToInt((((1 + k) | 0) / 0.75)) : 16), 0.75).mj(it);
});
$p.X = (function() {
  return new $c_scm_HashMap$$anon$6(16, 0.75);
});
$p.aM = (function(it) {
  return this.pk(it);
});
var $d_scm_HashMap$ = new $TypeData().i($c_scm_HashMap$, "scala.collection.mutable.HashMap$", ({
  fI: 1,
  a: 1,
  ay: 1
}));
var $n_scm_HashMap$;
function $m_scm_HashMap$() {
  if ((!$n_scm_HashMap$)) {
    $n_scm_HashMap$ = new $c_scm_HashMap$();
  }
  return $n_scm_HashMap$;
}
function $isArrayOf_s_math_ScalaNumber(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.gB)));
}
/** @constructor */
function $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(f) {
  this.m9 = null;
  this.m9 = f;
}
$p = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = new $h_sr_AbstractFunction0();
$p.constructor = $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c;
/** @constructor */
function $h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c() {
}
$h_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c.prototype = $p;
$p.b6 = (function() {
  return (0, this.m9)();
});
var $d_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c = new $TypeData().i($c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c, "scala.runtime.AbstractFunction0.$$Lambda$07eded5776954a9c145e92c329afd52873ad179c", ({
  h3: 1,
  h2: 1,
  dM: 1
}));
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(f) {
  this.ma = null;
  this.ma = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919() {
}
$h_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919.prototype = $p;
$p.l = (function(x0) {
  return (0, this.ma)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919, "scala.runtime.AbstractFunction1.$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919", ({
  h5: 1,
  h4: 1,
  i: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(f) {
  this.mb = null;
  this.mb = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8() {
}
$h_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8.prototype = $p;
$p.ah = (function(x0, x1) {
  return (0, this.mb)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8 = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8, "scala.runtime.AbstractFunction2.$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8", ({
  h6: 1,
  cA: 1,
  aQ: 1
}));
/** @constructor */
function $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(f) {
  this.mc = null;
  this.mc = f;
}
$p = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = new $h_sr_AbstractFunction3();
$p.constructor = $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825;
/** @constructor */
function $h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825() {
}
$h_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825.prototype = $p;
$p.mq = (function(x0, x1, x2) {
  return (0, this.mc)(x0, x1, x2);
});
var $d_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825 = new $TypeData().i($c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825, "scala.runtime.AbstractFunction3.$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825", ({
  h8: 1,
  h7: 1,
  dN: 1
}));
var $d_sr_Nothing$ = new $TypeData().i(0, "scala.runtime.Nothing$", ({
  hc: 1,
  N: 1,
  a: 1
}));
function $p_Lfairweir_core_CostModel__blend__D__D__D($thiz, previous, latest) {
  return (previous + (0.2 * (latest - previous)));
}
/** @constructor */
function $c_Lfairweir_core_CostModel(inputRatio, outputMean) {
  this.eU = 0.0;
  this.fA = null;
  this.eU = inputRatio;
  this.fA = outputMean;
}
$p = $c_Lfairweir_core_CostModel.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_CostModel;
/** @constructor */
function $h_Lfairweir_core_CostModel() {
}
$h_Lfairweir_core_CostModel.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 1717261116);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.eU));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fA));
  return $m_sr_Statics$().L(acc, 2);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_CostModel)) {
    if ((this.eU === x$0.eU)) {
      var x = this.fA;
      var x$2 = x$0.fA;
      return ((x === null) ? (x$2 === null) : x.m(x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "CostModel";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.eU;
  }
  if ((n === 1)) {
    return this.fA;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.p6 = (function(inputGuess_$_lo, inputGuess_$_hi, maxOutput) {
  if (maxOutput.g()) {
    var limit = $m_s_None$();
  } else {
    var x0 = maxOutput.a4();
    var $x_1 = $uJ(x0);
    var _$1$2_$_lo = $x_1.l;
    var _$1$2_$_hi = $x_1.h;
    var limit = new $c_s_Some(((4.294967296E9 * _$1$2_$_hi) + (_$1$2_$_lo >>> 0.0)));
  }
  var this$3 = this.fA;
  var this$4 = (this$3.g() ? limit : this$3);
  var expected = (+(this$4.g() ? 512.0 : this$4.a4()));
  var output = (limit.g() ? expected : Math.min(expected, (+limit.a4())));
  var $x_2 = $m_RTLong$().eb(Math.ceil(((((4.294967296E9 * inputGuess_$_hi) + (inputGuess_$_lo >>> 0.0)) * this.eU) + output)));
  var y_$_lo = $x_2.l;
  var y_$_hi = $x_2.h;
  if (((y_$_hi === 0) ? (y_$_lo === 0) : (y_$_hi < 0))) {
    return $bL(1, 0);
  } else {
    return $bL(y_$_lo, y_$_hi);
  }
});
$p.pR = (function(inputGuess_$_lo, inputGuess_$_hi, usage) {
  if (((inputGuess_$_hi === 0) ? (inputGuess_$_lo === 0) : (inputGuess_$_hi < 0))) {
    var $x_4 = true;
  } else {
    var x_$_lo = usage.g2;
    var x_$_hi = usage.g3;
    var $x_4 = ((x_$_hi === 0) ? (x_$_lo === 0) : (x_$_hi < 0));
  }
  if ($x_4) {
    var $x_3 = this.eU;
  } else {
    var $x_5 = this.eU;
    var x$1_$_lo = usage.g2;
    var x$1_$_hi = usage.g3;
    var $x_3 = $p_Lfairweir_core_CostModel__blend__D__D__D(this, $x_5, Math.min(Math.max((((4.294967296E9 * x$1_$_hi) + (x$1_$_lo >>> 0.0)) / ((4.294967296E9 * inputGuess_$_hi) + (inputGuess_$_lo >>> 0.0))), 0.1), 10.0));
  }
  var this$13 = this.fA;
  if (this$13.g()) {
    var x$4_$_lo = usage.g4;
    var x$4_$_hi = usage.g5;
    var $x_1 = ((4.294967296E9 * x$4_$_hi) + (x$4_$_lo >>> 0.0));
  } else {
    var $x_2 = this$13.a4();
    var x$5_$_lo = usage.g4;
    var x$5_$_hi = usage.g5;
    var $x_1 = $p_Lfairweir_core_CostModel__blend__D__D__D(this, (+$x_2), ((4.294967296E9 * x$5_$_hi) + (x$5_$_lo >>> 0.0)));
  }
  return new $c_Lfairweir_core_CostModel($x_3, new $c_s_Some($x_1));
});
function $isArrayOf_Lfairweir_core_CostModel(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b3)));
}
var $d_Lfairweir_core_CostModel = new $TypeData().i($c_Lfairweir_core_CostModel, "fairweir.core.CostModel", ({
  b3: 1,
  c: 1,
  q: 1,
  a: 1
}));
function $p_Lfairweir_core_FairScheduler__charged__J__D($thiz, tokens_$_lo, tokens_$_hi) {
  var _1 = $thiz.c3.fD;
  var _2 = $thiz.c3.fC;
  if ((_1 instanceof $c_s_Some)) {
    var perMinute = (+_1.cq);
    if ((_2 instanceof $c_s_Some)) {
      var requests = (+_2.cq);
      return Math.max(((4.294967296E9 * tokens_$_hi) + (tokens_$_lo >>> 0.0)), (perMinute / requests));
    }
  }
  if ((($m_s_None$() === _1) && (_2 instanceof $c_s_Some))) {
    return 1.0;
  }
  return ((4.294967296E9 * tokens_$_hi) + (tokens_$_lo >>> 0.0));
}
function $p_Lfairweir_core_FairScheduler__updated__T__Lfairweir_core_FairScheduler$Tenant__Lfairweir_core_FairScheduler($thiz, name, tenant) {
  var tenants$10 = $thiz.bD.d8(name, tenant);
  return new $c_Lfairweir_core_FairScheduler($thiz.c3, tenants$10, $thiz.cC, $thiz.cB, $thiz.cg, $thiz.cD, $thiz.ci, $thiz.cj);
}
function $p_Lfairweir_core_FairScheduler__refill__J__Lfairweir_core_FairScheduler($thiz, now_$_lo, now_$_hi) {
  var this$1 = $thiz.cC;
  var tokens$11 = (this$1.g() ? $m_s_None$() : new $c_s_Some(this$1.a4().km(now_$_lo, now_$_hi)));
  var this$3 = $thiz.cB;
  var requests$11 = (this$3.g() ? $m_s_None$() : new $c_s_Some(this$3.a4().km(now_$_lo, now_$_hi)));
  return new $c_Lfairweir_core_FairScheduler($thiz.c3, $thiz.bD, tokens$11, requests$11, $thiz.cg, $thiz.cD, $thiz.ci, $thiz.cj);
}
function $p_Lfairweir_core_FairScheduler__charge__D__Lfairweir_core_FairScheduler($thiz, amount) {
  var this$1 = $thiz.cC;
  if (this$1.g()) {
    var tokens$12 = $m_s_None$();
  } else {
    var x0 = this$1.a4();
    var tokens$12 = new $c_s_Some(((amount >= 0.0) ? x0.jn(amount) : x0.pp((-amount))));
  }
  return new $c_Lfairweir_core_FairScheduler($thiz.c3, $thiz.bD, tokens$12, $thiz.cB, $thiz.cg, $thiz.cD, $thiz.ci, $thiz.cj);
}
function $p_Lfairweir_core_FairScheduler__dropExpired__J__T2($thiz, now_$_lo, now_$_hi) {
  var this$5 = new $c_sc_Iterator$$anon$10(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$22$2) => {
    var this$2 = _$22$2.c4;
    var b = $m_sci_Queue$().X();
    var it = this$2.d();
    while (it.n()) {
      var elem = it.f();
      var $x_1 = elem;
      var x_$_lo = $x_1.fh;
      var x_$_hi = $x_1.fi;
      if (((x_$_hi === now_$_hi) ? ((x_$_lo >>> 0) <= (now_$_lo >>> 0)) : (x_$_hi < now_$_hi))) {
        b.aa(elem);
      }
    }
    return b.aS();
  })), $thiz.bD.fz());
  var expired = $m_sci_Vector$().dA(this$5);
  if ($f_sc_SeqOps__isEmpty__Z(expired)) {
    return $ct_T2__O__O__(new $c_T2(), $thiz, expired);
  } else {
    var kept = $thiz.bD.gu(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((_$24$2, t$2) => {
      var this$8 = t$2.c4;
      var b$1 = $m_sci_Queue$().X();
      var it$1 = this$8.d();
      while (it$1.n()) {
        var elem$1 = it$1.f();
        var $x_2 = elem$1;
        var x$1_$_lo = $x_2.fh;
        var x$1_$_hi = $x_2.fi;
        if (((x$1_$_hi === now_$_hi) ? ((x$1_$_lo >>> 0) > (now_$_lo >>> 0)) : (x$1_$_hi > now_$_hi))) {
          b$1.aa(elem$1);
        }
      }
      var queue$6 = b$1.aS();
      var $x_5 = t$2.cE;
      var $x_4 = t$2.cV;
      var $x_3 = t$2;
      return new $c_Lfairweir_core_FairScheduler$Tenant($x_5, queue$6, $x_4, $x_3.e7, $x_3.e8);
    })));
    return $ct_T2__O__O__(new $c_T2(), new $c_Lfairweir_core_FairScheduler($thiz.c3, kept, $thiz.cC, $thiz.cB, $thiz.cg, $thiz.cD, $thiz.ci, $thiz.cj), $f_sc_SeqOps__sortBy__F1__s_math_Ordering__O(expired, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$26$2) => {
      var $x_6 = _$26$2;
      return $bL($x_6.du, $x_6.dv);
    })), $m_s_math_Ordering$Long$()));
  }
}
function $p_Lfairweir_core_FairScheduler__admitAll__J__sci_Vector__T3($thiz, now_$_lo, now_$_hi, admitted) {
  var \u03b4this$tailLocal1 = $thiz;
  var admitted$tailLocal1 = admitted;
  while (true) {
    var this$1 = \u03b4this$tailLocal1.c3.gy;
    var \u03b4this$tailLocal1$3 = \u03b4this$tailLocal1;
    if ((!this$1.g())) {
      var x0 = this$1.a4();
      var _$27$2 = (x0 | 0);
      var $x_1 = (\u03b4this$tailLocal1$3.cg.an() >= _$27$2);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return new $c_T3(\u03b4this$tailLocal1, admitted$tailLocal1, $m_s_None$());
    } else {
      var x37 = $p_Lfairweir_core_FairScheduler__nextInLine__s_Option(\u03b4this$tailLocal1);
      if (($m_s_None$() === x37)) {
        return new $c_T3(\u03b4this$tailLocal1, admitted$tailLocal1, $m_s_None$());
      }
      if ((x37 instanceof $c_s_Some)) {
        var x39 = x37.cq;
        if ((x39 !== null)) {
          var name = x39.J();
          var tenant = x39.D();
          var ticket = tenant.c4.w();
          var $x_5 = $m_sci_Vector$();
          var x$1_$_lo = \u03b4this$tailLocal1.ci;
          var x$1_$_hi = \u03b4this$tailLocal1.cj;
          var lo = ((x$1_$_lo - now_$_lo) | 0);
          var hi = ((((x$1_$_hi - now_$_hi) | 0) - (((lo >>> 0) > (x$1_$_lo >>> 0)) | 0)) | 0);
          var this$5 = \u03b4this$tailLocal1.cB;
          if (this$5.g()) {
            var x1_$_lo = 0;
            var x1_$_hi = 0;
          } else {
            var $x_3 = this$5.a4().kL(1.0);
            var x1_$_lo = $x_3.l;
            var x1_$_hi = $x_3.h;
          }
          var this$6 = \u03b4this$tailLocal1.cC;
          var \u03b4this$tailLocal1$2 = \u03b4this$tailLocal1;
          if (this$6.g()) {
            var x2_$_lo = 0;
            var x2_$_hi = 0;
          } else {
            var x0$2 = this$6.a4();
            var x$2_$_lo = ticket.ds;
            var x$2_$_hi = ticket.dt;
            var $x_4 = x0$2.kL((((4.294967296E9 * x$2_$_hi) + (x$2_$_lo >>> 0.0)) + (\u03b4this$tailLocal1$2.c3.gx * x0$2.d9)));
            var x2_$_lo = $x_4.l;
            var x2_$_hi = $x_4.h;
          }
          var $x_2 = $uJ($f_sc_IterableOnceOps__max__s_math_Ordering__O($x_5.dA($ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [$bL(lo, hi), $bL(x1_$_lo, x1_$_hi), $bL(x2_$_lo, x2_$_hi)])), $m_s_math_Ordering$Long$()));
          var wait_$_lo = $x_2.l;
          var wait_$_hi = $x_2.h;
          if (((wait_$_hi === 0) ? (wait_$_lo !== 0) : (wait_$_hi > 0))) {
            var $x_7 = \u03b4this$tailLocal1;
            var $x_6 = admitted$tailLocal1;
            var lo$1 = ((now_$_lo + wait_$_lo) | 0);
            var hi$1 = ((((now_$_hi + wait_$_hi) | 0) + (((lo$1 >>> 0) < (now_$_lo >>> 0)) | 0)) | 0);
            return new $c_T3($x_7, $x_6, new $c_s_Some($bL(lo$1, hi$1)));
          } else {
            var $x_10 = \u03b4this$tailLocal1.bD;
            var queue$7 = tenant.c4.no();
            var service$6 = (tenant.cV + ($p_Lfairweir_core_FairScheduler__charged__J__D(\u03b4this$tailLocal1, ticket.ds, ticket.dt) / tenant.cE.eV));
            var $x_9 = tenant.cE;
            var $x_8 = tenant;
            var tenants$13 = $x_10.d8(name, new $c_Lfairweir_core_FairScheduler$Tenant($x_9, queue$7, service$6, $x_8.e7, $x_8.e8));
            var this$17 = \u03b4this$tailLocal1.cC;
            if (this$17.g()) {
              var tokens$13 = $m_s_None$();
            } else {
              var $x_11 = this$17.a4();
              var x$3_$_lo = ticket.ds;
              var x$3_$_hi = ticket.dt;
              var tokens$13 = new $c_s_Some($x_11.jn(((4.294967296E9 * x$3_$_hi) + (x$3_$_lo >>> 0.0))));
            }
            var this$20 = \u03b4this$tailLocal1.cB;
            var requests$13 = (this$20.g() ? $m_s_None$() : new $c_s_Some(this$20.a4().jn(1.0)));
            var inFlight$13 = \u03b4this$tailLocal1.cg.d8($bL(ticket.du, ticket.dv), ticket);
            var x$4 = \u03b4this$tailLocal1.cD;
            var y = tenant.cV;
            var virtualTime$13 = Math.max(x$4, y);
            var limits$13 = \u03b4this$tailLocal1.c3;
            var $x_12 = \u03b4this$tailLocal1;
            var pausedUntil$13_$_lo = $x_12.ci;
            var pausedUntil$13_$_hi = $x_12.cj;
            var \u03b4this$tailLocal1$tmp1 = new $c_Lfairweir_core_FairScheduler(limits$13, tenants$13, tokens$13, requests$13, inFlight$13, virtualTime$13, pausedUntil$13_$_lo, pausedUntil$13_$_hi);
            var admitted$tailLocal1$tmp1 = admitted$tailLocal1.ft(ticket);
            \u03b4this$tailLocal1 = \u03b4this$tailLocal1$tmp1;
            admitted$tailLocal1 = admitted$tailLocal1$tmp1;
            continue;
          }
        }
      }
      throw new $c_s_MatchError(x37);
    }
  }
}
function $p_Lfairweir_core_FairScheduler__nextInLine__s_Option($thiz) {
  return $f_sc_IterableOnceOps__minByOption__F1__s_math_Ordering__s_Option(new $c_sc_Iterator$$anon$6(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$31$2) => (!_$31$2.D().c4.g()))), false, $thiz.bD.d()), new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    var t = x$1$2.D();
    var $x_2 = t.cV;
    var $x_1 = t.c4.w();
    return $ct_T2__O__O__(new $c_T2(), $x_2, $bL($x_1.du, $x_1.dv));
  })), ($m_s_math_Ordering$(), new $c_s_math_Ordering$Tuple2Ordering($m_s_math_Ordering$DeprecatedDoubleOrdering$(), $m_s_math_Ordering$Long$())));
}
/** @constructor */
function $c_Lfairweir_core_FairScheduler(limits, tenants, tokens, requests, inFlight, virtualTime, pausedUntil_$_lo, pausedUntil_$_hi) {
  this.c3 = null;
  this.bD = null;
  this.cC = null;
  this.cB = null;
  this.cg = null;
  this.cD = 0.0;
  this.ci = 0;
  this.cj = 0;
  this.c3 = limits;
  this.bD = tenants;
  this.cC = tokens;
  this.cB = requests;
  this.cg = inFlight;
  this.cD = virtualTime;
  this.ci = pausedUntil_$_lo;
  this.cj = pausedUntil_$_hi;
}
$p = $c_Lfairweir_core_FairScheduler.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_FairScheduler;
/** @constructor */
function $h_Lfairweir_core_FairScheduler() {
}
$h_Lfairweir_core_FairScheduler.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 1786970583);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.c3));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.bD));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cC));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cB));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cg));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.cD));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.ci, this.cj));
  return $m_sr_Statics$().L(acc, 7);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_FairScheduler)) {
    if ((this.cD === x$0.cD)) {
      var x_$_lo = this.ci;
      var x_$_hi = this.cj;
      var $x_6 = x$0;
      var x$1_$_lo = $x_6.ci;
      var x$1_$_hi = $x_6.cj;
      var $x_5 = (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      var $x_5 = false;
    }
    if ($x_5) {
      var x$2 = this.c3;
      var x$2$1 = x$0.c3;
      var $x_4 = ((x$2 === null) ? (x$2$1 === null) : x$2.m(x$2$1));
    } else {
      var $x_4 = false;
    }
    if ($x_4) {
      var x$3 = this.bD;
      var x$4 = x$0.bD;
      var $x_3 = ((x$3 === null) ? (x$4 === null) : x$3.m(x$4));
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$5 = this.cC;
      var x$6 = x$0.cC;
      var $x_2 = ((x$5 === null) ? (x$6 === null) : x$5.m(x$6));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$7 = this.cB;
      var x$8 = x$0.cB;
      var $x_1 = ((x$7 === null) ? (x$8 === null) : x$7.m(x$8));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$9 = this.cg;
      var x$10 = x$0.cg;
      return ((x$9 === null) ? (x$10 === null) : x$9.m(x$10));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 7;
});
$p.O = (function() {
  return "FairScheduler";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.c3;
      break;
    }
    case 1: {
      return this.bD;
      break;
    }
    case 2: {
      return this.cC;
      break;
    }
    case 3: {
      return this.cB;
      break;
    }
    case 4: {
      return this.cg;
      break;
    }
    case 5: {
      return this.cD;
      break;
    }
    case 6: {
      return $bL(this.ci, this.cj);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
$p.pT = (function(ticket) {
  var x5 = this.bD.cl(ticket.dF);
  if (($m_s_None$() === x5)) {
    return new $c_s_util_Left($s_Lfairweir_core_Rejection$__UnknownTenant__Lfairweir_core_Rejection());
  }
  if ((x5 instanceof $c_s_Some)) {
    var x9 = x5.cq;
    if (($f_sc_LinearSeqOps__lengthCompare__I__I(x9.c4, x9.cE.gz) >= 0)) {
      return new $c_s_util_Left($s_Lfairweir_core_Rejection$__QueueFull__Lfairweir_core_Rejection());
    }
    var start = (x9.c4.g() ? Math.max(x9.cV, this.cD) : x9.cV);
    var $x_3 = ticket.dF;
    var queue$1 = x9.c4.mI(ticket);
    var $x_2 = x9.cE;
    var $x_1 = x9;
    return new $c_s_util_Right($p_Lfairweir_core_FairScheduler__updated__T__Lfairweir_core_FairScheduler$Tenant__Lfairweir_core_FairScheduler(this, $x_3, new $c_Lfairweir_core_FairScheduler$Tenant($x_2, queue$1, start, $x_1.e7, $x_1.e8)));
  }
  throw new $c_s_MatchError(x5);
});
$p.pZ = (function(now_$_lo, now_$_hi) {
  matchResult5: {
    var \u03b42$;
    var x10 = $p_Lfairweir_core_FairScheduler__dropExpired__J__T2($p_Lfairweir_core_FairScheduler__refill__J__Lfairweir_core_FairScheduler(this, now_$_lo, now_$_hi), now_$_lo, now_$_hi);
    if ((x10 !== null)) {
      x10.J();
      x10.D();
      var \u03b42$ = x10;
      break matchResult5;
    }
    throw new $c_s_MatchError(x10);
  }
  var live$2 = \u03b42$.J();
  var expired$2 = \u03b42$.D();
  matchResult6: {
    var \u03b44$;
    var x13 = $p_Lfairweir_core_FairScheduler__admitAll__J__sci_Vector__T3(live$2, now_$_lo, now_$_hi, ($m_sci_Vector$(), $m_sci_Vector0$()));
    if ((x13 !== null)) {
      var \u03b44$ = x13;
      break matchResult6;
    }
    throw new $c_s_MatchError(x13);
  }
  var next$2 = \u03b44$.eh;
  var admitted$2 = \u03b44$.fL;
  var quotaWait$2 = \u03b44$.fM;
  var nextDeadline = new $c_sc_Iterator$$anon$9(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$2$2) => {
    var $x_1 = _$2$2;
    return $bL($x_1.fh, $x_1.fi);
  })), new $c_sc_Iterator$$anon$10(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => _$1$2.c4)), next$2.bD.fz()));
  return $ct_T2__O__O__(new $c_T2(), next$2, new $c_Lfairweir_core_Poll(admitted$2, expired$2, $f_sc_IterableOnceOps__minOption__s_math_Ordering__s_Option(quotaWait$2.d().eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => nextDeadline))), $m_s_math_Ordering$Long$())));
});
$p.qk = (function(id_$_lo, id_$_hi, actualTokens_$_lo, actualTokens_$_hi, now_$_lo, now_$_hi) {
  var this$1 = this.cg.cl($bL(id_$_lo, id_$_hi));
  if (this$1.g()) {
    return this;
  } else {
    var x0 = this$1.a4();
    var $x_1 = x0;
    var x_$_lo = $x_1.ds;
    var x_$_hi = $x_1.dt;
    var lo = ((actualTokens_$_lo - x_$_lo) | 0);
    var hi = ((((actualTokens_$_hi - x_$_hi) | 0) - (((lo >>> 0) > (actualTokens_$_lo >>> 0)) | 0)) | 0);
    var difference = ((4.294967296E9 * hi) + (lo >>> 0.0));
    var $x_3 = $p_Lfairweir_core_FairScheduler__charged__J__D(this, actualTokens_$_lo, actualTokens_$_hi);
    var $x_2 = x0;
    var correction = ($x_3 - $p_Lfairweir_core_FairScheduler__charged__J__D(this, $x_2.ds, $x_2.dt));
    var tenant = this.bD.l(x0.dF);
    var \u03b46$ = $p_Lfairweir_core_FairScheduler__refill__J__Lfairweir_core_FairScheduler(this, now_$_lo, now_$_hi);
    var inFlight$2 = this.cg.eQ($bL(id_$_lo, id_$_hi));
    var $x_11 = \u03b46$.c3;
    var $x_10 = \u03b46$.bD;
    var $x_9 = \u03b46$.cC;
    var $x_8 = \u03b46$.cB;
    var $x_7 = \u03b46$.cD;
    var $x_6 = \u03b46$;
    var $x_5 = $p_Lfairweir_core_FairScheduler__charge__D__Lfairweir_core_FairScheduler(new $c_Lfairweir_core_FairScheduler($x_11, $x_10, $x_9, $x_8, inFlight$2, $x_7, $x_6.ci, $x_6.cj), difference);
    var $x_4 = x0.dF;
    var service$2 = (tenant.cV + (correction / tenant.cE.eV));
    var x$1_$_lo = tenant.e7;
    var x$1_$_hi = tenant.e8;
    var lo$1 = ((x$1_$_lo + actualTokens_$_lo) | 0);
    var hi$1 = ((((x$1_$_hi + actualTokens_$_hi) | 0) + (((lo$1 >>> 0) < (x$1_$_lo >>> 0)) | 0)) | 0);
    return $p_Lfairweir_core_FairScheduler__updated__T__Lfairweir_core_FairScheduler$Tenant__Lfairweir_core_FairScheduler($x_5, $x_4, new $c_Lfairweir_core_FairScheduler$Tenant(tenant.cE, tenant.c4, service$2, lo$1, hi$1));
  }
});
$p.q6 = (function(id_$_lo, id_$_hi, now_$_lo, now_$_hi) {
  var this$1 = this.cg.cl($bL(id_$_lo, id_$_hi));
  if (this$1.g()) {
    return this;
  } else {
    var x0 = this$1.a4();
    var tenant = this.bD.l(x0.dF);
    var this$2 = tenant.c4;
    var first = $m_sci_Queue$().X();
    var second = $m_sci_Queue$().X();
    var it = this$2.d();
    var inFirst = true;
    while ((it.n() && inFirst)) {
      var a = it.f();
      var $x_1 = a;
      var x_$_lo = $x_1.du;
      var x_$_hi = $x_1.dv;
      if (((x_$_hi === id_$_hi) ? ((x_$_lo >>> 0) < (id_$_lo >>> 0)) : (x_$_hi < id_$_hi))) {
        first.aa(a);
      } else {
        second.aa(a);
        inFirst = false;
      }
    }
    while (it.n()) {
      second.aa(it.f());
    }
    var \u03b48$___1 = first.aS();
    var \u03b48$___2 = second.aS();
    var before$2 = \u03b48$___1;
    var after$2 = \u03b48$___2;
    var \u03b49$ = $p_Lfairweir_core_FairScheduler__refill__J__Lfairweir_core_FairScheduler(this, now_$_lo, now_$_hi);
    var inFlight$3 = this.cg.eQ($bL(id_$_lo, id_$_hi));
    var $x_15 = \u03b49$.c3;
    var $x_14 = \u03b49$.bD;
    var $x_13 = \u03b49$.cC;
    var $x_12 = \u03b49$.cB;
    var $x_11 = \u03b49$.cD;
    var $x_10 = \u03b49$;
    var $x_9 = new $c_Lfairweir_core_FairScheduler($x_15, $x_14, $x_13, $x_12, inFlight$3, $x_11, $x_10.ci, $x_10.cj);
    var $x_8 = x0;
    var x$1_$_lo = $x_8.ds;
    var x$1_$_hi = $x_8.dt;
    var $x_7 = $p_Lfairweir_core_FairScheduler__charge__D__Lfairweir_core_FairScheduler($x_9, (-((4.294967296E9 * x$1_$_hi) + (x$1_$_lo >>> 0.0))));
    var $x_6 = x0.dF;
    var queue$4 = before$2.mI(x0).mo(after$2);
    var $x_3 = tenant.cV;
    var $x_2 = x0;
    var service$3 = ($x_3 - ($p_Lfairweir_core_FairScheduler__charged__J__D(this, $x_2.ds, $x_2.dt) / tenant.cE.eV));
    var $x_5 = tenant.cE;
    var $x_4 = tenant;
    return $p_Lfairweir_core_FairScheduler__updated__T__Lfairweir_core_FairScheduler$Tenant__Lfairweir_core_FairScheduler($x_7, $x_6, new $c_Lfairweir_core_FairScheduler$Tenant($x_5, queue$4, service$3, $x_4.e7, $x_4.e8));
  }
});
$p.pY = (function(time_$_lo, time_$_hi) {
  var x_$_lo = this.ci;
  var x_$_hi = this.cj;
  if (((x_$_hi === time_$_hi) ? ((x_$_lo >>> 0) > (time_$_lo >>> 0)) : (x_$_hi > time_$_hi))) {
    var pausedUntil$5_$_lo = x_$_lo;
    var pausedUntil$5_$_hi = x_$_hi;
  } else {
    var pausedUntil$5_$_lo = time_$_lo;
    var pausedUntil$5_$_hi = time_$_hi;
  }
  return new $c_Lfairweir_core_FairScheduler(this.c3, this.bD, this.cC, this.cB, this.cg, this.cD, pausedUntil$5_$_lo, pausedUntil$5_$_hi);
});
function $isArrayOf_Lfairweir_core_FairScheduler(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b4)));
}
var $d_Lfairweir_core_FairScheduler = new $TypeData().i($c_Lfairweir_core_FairScheduler, "fairweir.core.FairScheduler", ({
  b4: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_FairScheduler$Tenant(policy, queue, service, tokensServed_$_lo, tokensServed_$_hi) {
  this.cE = null;
  this.c4 = null;
  this.cV = 0.0;
  this.e7 = 0;
  this.e8 = 0;
  this.cE = policy;
  this.c4 = queue;
  this.cV = service;
  this.e7 = tokensServed_$_lo;
  this.e8 = tokensServed_$_hi;
}
$p = $c_Lfairweir_core_FairScheduler$Tenant.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_FairScheduler$Tenant;
/** @constructor */
function $h_Lfairweir_core_FairScheduler$Tenant() {
}
$h_Lfairweir_core_FairScheduler$Tenant.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1793469238));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cE));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.c4));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.cV));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.e7, this.e8));
  return $m_sr_Statics$().L(acc, 4);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_FairScheduler$Tenant)) {
    if ((this.cV === x$0.cV)) {
      var x_$_lo = this.e7;
      var x_$_hi = this.e8;
      var $x_3 = x$0;
      var x$1_$_lo = $x_3.e7;
      var x$1_$_hi = $x_3.e8;
      var $x_2 = (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$2 = this.cE;
      var x$2$1 = x$0.cE;
      var $x_1 = ((x$2 === null) ? (x$2$1 === null) : x$2.m(x$2$1));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.c4;
      var x$4 = x$0.c4;
      return ((x$3 === null) ? (x$4 === null) : $f_sc_Seq__equals__O__Z(x$3, x$4));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 4;
});
$p.O = (function() {
  return "Tenant";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.cE;
      break;
    }
    case 1: {
      return this.c4;
      break;
    }
    case 2: {
      return this.cV;
      break;
    }
    case 3: {
      return $bL(this.e7, this.e8);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_core_FairScheduler$Tenant(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b5)));
}
var $d_Lfairweir_core_FairScheduler$Tenant = new $TypeData().i($c_Lfairweir_core_FairScheduler$Tenant, "fairweir.core.FairScheduler$Tenant", ({
  b5: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_Limits(tokensPerMinute, requestsPerMinute, maxConcurrent, burstSeconds, cushion) {
  this.fD = null;
  this.fC = null;
  this.gy = null;
  this.fB = 0.0;
  this.gx = 0.0;
  this.fD = tokensPerMinute;
  this.fC = requestsPerMinute;
  this.gy = maxConcurrent;
  this.fB = burstSeconds;
  this.gx = cushion;
  var this$1 = (tokensPerMinute.g() ? requestsPerMinute : tokensPerMinute);
  if ((!(!(this$1.g() ? maxConcurrent : this$1).g()))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: set at least one of tokensPerMinute, requestsPerMinute or maxConcurrent");
  }
  if ((!(tokensPerMinute.g() || ((+tokensPerMinute.a4()) > 0.0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: tokensPerMinute must be positive");
  }
  if ((!(requestsPerMinute.g() || ((+requestsPerMinute.a4()) > 0.0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: requestsPerMinute must be positive");
  }
  if ((!(maxConcurrent.g() || ((maxConcurrent.a4() | 0) > 0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: maxConcurrent must be positive");
  }
  if ((!(burstSeconds > 0.0))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: burstSeconds must be positive");
  }
  if ((!((cushion >= 0.0) && (cushion < 1.0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: cushion must be at least 0 and below 1");
  }
}
$p = $c_Lfairweir_core_Limits.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Limits;
/** @constructor */
function $h_Lfairweir_core_Limits() {
}
$h_Lfairweir_core_Limits.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-2018830280));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fD));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fC));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.gy));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.fB));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.gx));
  return $m_sr_Statics$().L(acc, 5);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_Limits)) {
    if (((this.fB === x$0.fB) && (this.gx === x$0.gx))) {
      var x = this.fD;
      var x$2 = x$0.fD;
      var $x_2 = ((x === null) ? (x$2 === null) : x.m(x$2));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$3 = this.fC;
      var x$4 = x$0.fC;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : x$3.m(x$4));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.gy;
      var x$6 = x$0.gy;
      return ((x$5 === null) ? (x$6 === null) : x$5.m(x$6));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 5;
});
$p.O = (function() {
  return "Limits";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.fD;
      break;
    }
    case 1: {
      return this.fC;
      break;
    }
    case 2: {
      return this.gy;
      break;
    }
    case 3: {
      return this.fB;
      break;
    }
    case 4: {
      return this.gx;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_core_Limits(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b6)));
}
var $d_Lfairweir_core_Limits = new $TypeData().i($c_Lfairweir_core_Limits, "fairweir.core.Limits", ({
  b6: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_Poll(admitted, expired, wakeAt) {
  this.h7 = null;
  this.h8 = null;
  this.h9 = null;
  this.h7 = admitted;
  this.h8 = expired;
  this.h9 = wakeAt;
}
$p = $c_Lfairweir_core_Poll.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Poll;
/** @constructor */
function $h_Lfairweir_core_Poll() {
}
$h_Lfairweir_core_Poll.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, (-804811418), true);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_Poll)) {
    var x = this.h7;
    var x$2 = x$0.h7;
    if (((x === null) ? (x$2 === null) : x.m(x$2))) {
      var x$3 = this.h8;
      var x$4 = x$0.h8;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : x$3.m(x$4));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.h9;
      var x$6 = x$0.h9;
      return ((x$5 === null) ? (x$6 === null) : x$5.m(x$6));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 3;
});
$p.O = (function() {
  return "Poll";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.h7;
      break;
    }
    case 1: {
      return this.h8;
      break;
    }
    case 2: {
      return this.h9;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_core_Poll(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b7)));
}
var $d_Lfairweir_core_Poll = new $TypeData().i($c_Lfairweir_core_Poll, "fairweir.core.Poll", ({
  b7: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_TenantPolicy(weight, maxQueued, maxWaitMs_$_lo, maxWaitMs_$_hi) {
  this.eV = 0.0;
  this.gz = 0;
  this.hP = 0;
  this.hQ = 0;
  this.eV = weight;
  this.gz = maxQueued;
  this.hP = maxWaitMs_$_lo;
  this.hQ = maxWaitMs_$_hi;
  if ((!(weight > 0.0))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: weight must be positive");
  }
  if ((!(maxQueued > 0))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: maxQueued must be positive");
  }
  if ((!((maxWaitMs_$_hi === 0) ? (maxWaitMs_$_lo !== 0) : (maxWaitMs_$_hi > 0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: maxWaitMs must be positive");
  }
}
$p = $c_Lfairweir_core_TenantPolicy.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_TenantPolicy;
/** @constructor */
function $h_Lfairweir_core_TenantPolicy() {
}
$h_Lfairweir_core_TenantPolicy.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1813502308));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.eV));
  acc = $m_sr_Statics$().e(acc, this.gz);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.hP, this.hQ));
  return $m_sr_Statics$().L(acc, 3);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_TenantPolicy)) {
    if (((this.eV === x$0.eV) && (this.gz === x$0.gz))) {
      var x_$_lo = this.hP;
      var x_$_hi = this.hQ;
      var $x_1 = x$0;
      var x$1_$_lo = $x_1.hP;
      var x$1_$_hi = $x_1.hQ;
      return (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 3;
});
$p.O = (function() {
  return "TenantPolicy";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.eV;
      break;
    }
    case 1: {
      return this.gz;
      break;
    }
    case 2: {
      return $bL(this.hP, this.hQ);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_core_TenantPolicy(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b8)));
}
var $d_Lfairweir_core_TenantPolicy = new $TypeData().i($c_Lfairweir_core_TenantPolicy, "fairweir.core.TenantPolicy", ({
  b8: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_Ticket(id_$_lo, id_$_hi, tenant, cost_$_lo, cost_$_hi, enqueuedAt_$_lo, enqueuedAt_$_hi, deadline_$_lo, deadline_$_hi) {
  this.du = 0;
  this.dv = 0;
  this.dF = null;
  this.ds = 0;
  this.dt = 0;
  this.hR = 0;
  this.hS = 0;
  this.fh = 0;
  this.fi = 0;
  this.du = id_$_lo;
  this.dv = id_$_hi;
  this.dF = tenant;
  this.ds = cost_$_lo;
  this.dt = cost_$_hi;
  this.hR = enqueuedAt_$_lo;
  this.hS = enqueuedAt_$_hi;
  this.fh = deadline_$_lo;
  this.fi = deadline_$_hi;
}
$p = $c_Lfairweir_core_Ticket.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Ticket;
/** @constructor */
function $h_Lfairweir_core_Ticket() {
}
$h_Lfairweir_core_Ticket.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1790093524));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.du, this.dv));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.dF));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.ds, this.dt));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.hR, this.hS));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fh, this.fi));
  return $m_sr_Statics$().L(acc, 5);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_Ticket)) {
    var x_$_lo = this.du;
    var x_$_hi = this.dv;
    var $x_4 = x$0;
    var x$1_$_lo = $x_4.du;
    var x$1_$_hi = $x_4.dv;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.ds;
      var x$2_$_hi = this.dt;
      var $x_5 = x$0;
      var x$3_$_lo = $x_5.ds;
      var x$3_$_hi = $x_5.dt;
      var $x_3 = (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$4_$_lo = this.hR;
      var x$4_$_hi = this.hS;
      var $x_6 = x$0;
      var x$5_$_lo = $x_6.hR;
      var x$5_$_hi = $x_6.hS;
      var $x_2 = (((x$4_$_lo ^ x$5_$_lo) | (x$4_$_hi ^ x$5_$_hi)) === 0);
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$6_$_lo = this.fh;
      var x$6_$_hi = this.fi;
      var $x_7 = x$0;
      var x$7_$_lo = $x_7.fh;
      var x$7_$_hi = $x_7.fi;
      var $x_1 = (((x$6_$_lo ^ x$7_$_lo) | (x$6_$_hi ^ x$7_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return (this.dF === x$0.dF);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 5;
});
$p.O = (function() {
  return "Ticket";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return $bL(this.du, this.dv);
      break;
    }
    case 1: {
      return this.dF;
      break;
    }
    case 2: {
      return $bL(this.ds, this.dt);
      break;
    }
    case 3: {
      return $bL(this.hR, this.hS);
      break;
    }
    case 4: {
      return $bL(this.fh, this.fi);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_core_Ticket(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b9)));
}
var $d_Lfairweir_core_Ticket = new $TypeData().i($c_Lfairweir_core_Ticket, "fairweir.core.Ticket", ({
  b9: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_TokenBucket(capacity, perMs, level, updatedAt_$_lo, updatedAt_$_hi) {
  this.d9 = 0.0;
  this.dU = 0.0;
  this.ed = 0.0;
  this.eC = 0;
  this.eD = 0;
  this.d9 = capacity;
  this.dU = perMs;
  this.ed = level;
  this.eC = updatedAt_$_lo;
  this.eD = updatedAt_$_hi;
}
$p = $c_Lfairweir_core_TokenBucket.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_TokenBucket;
/** @constructor */
function $h_Lfairweir_core_TokenBucket() {
}
$h_Lfairweir_core_TokenBucket.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-310347485));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.d9));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.dU));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.ed));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.eC, this.eD));
  return $m_sr_Statics$().L(acc, 4);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_TokenBucket)) {
    if ((((this.d9 === x$0.d9) && (this.dU === x$0.dU)) && (this.ed === x$0.ed))) {
      var x_$_lo = this.eC;
      var x_$_hi = this.eD;
      var $x_1 = x$0;
      var x$1_$_lo = $x_1.eC;
      var x$1_$_hi = $x_1.eD;
      return (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 4;
});
$p.O = (function() {
  return "TokenBucket";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.d9;
      break;
    }
    case 1: {
      return this.dU;
      break;
    }
    case 2: {
      return this.ed;
      break;
    }
    case 3: {
      return $bL(this.eC, this.eD);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
$p.km = (function(now_$_lo, now_$_hi) {
  var x_$_lo = this.eC;
  var x_$_hi = this.eD;
  if (((now_$_hi === x_$_hi) ? ((now_$_lo >>> 0) <= (x_$_lo >>> 0)) : (now_$_hi < x_$_hi))) {
    return this;
  } else {
    var x$2 = this.d9;
    var $x_1 = this.ed;
    var x$1_$_lo = this.eC;
    var x$1_$_hi = this.eD;
    var lo = ((now_$_lo - x$1_$_lo) | 0);
    var y = ($x_1 + (((4.294967296E9 * ((((now_$_hi - x$1_$_hi) | 0) - (((lo >>> 0) > (now_$_lo >>> 0)) | 0)) | 0)) + (lo >>> 0.0)) * this.dU));
    var level$1 = Math.min(x$2, y);
    return new $c_Lfairweir_core_TokenBucket(this.d9, this.dU, level$1, now_$_lo, now_$_hi);
  }
});
$p.jn = (function(amount) {
  var level$2 = (this.ed - amount);
  return new $c_Lfairweir_core_TokenBucket(this.d9, this.dU, level$2, this.eC, this.eD);
});
$p.pp = (function(amount) {
  var x = this.d9;
  var y = (this.ed + amount);
  var level$3 = Math.min(x, y);
  return new $c_Lfairweir_core_TokenBucket(this.d9, this.dU, level$3, this.eC, this.eD);
});
$p.kL = (function(amount) {
  var missing = (Math.min(amount, this.d9) - this.ed);
  if ((missing <= 1.0E-6)) {
    return $bL(0, 0);
  } else {
    return $m_RTLong$().eb(Math.ceil((missing / this.dU)));
  }
});
function $isArrayOf_Lfairweir_core_TokenBucket(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ba)));
}
var $d_Lfairweir_core_TokenBucket = new $TypeData().i($c_Lfairweir_core_TokenBucket, "fairweir.core.TokenBucket", ({
  ba: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_core_Usage(input_$_lo, input_$_hi, output_$_lo, output_$_hi) {
  this.g2 = 0;
  this.g3 = 0;
  this.g4 = 0;
  this.g5 = 0;
  this.g2 = input_$_lo;
  this.g3 = input_$_hi;
  this.g4 = output_$_lo;
  this.g5 = output_$_hi;
}
$p = $c_Lfairweir_core_Usage.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Usage;
/** @constructor */
function $h_Lfairweir_core_Usage() {
}
$h_Lfairweir_core_Usage.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 82021761);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.g2, this.g3));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.g4, this.g5));
  return $m_sr_Statics$().L(acc, 2);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_core_Usage)) {
    var x_$_lo = this.g2;
    var x_$_hi = this.g3;
    var $x_1 = x$0;
    var x$1_$_lo = $x_1.g2;
    var x$1_$_hi = $x_1.g3;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.g4;
      var x$2_$_hi = this.g5;
      var $x_2 = x$0;
      var x$3_$_lo = $x_2.g4;
      var x$3_$_hi = $x_2.g5;
      return (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "Usage";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return $bL(this.g2, this.g3);
  }
  if ((n === 1)) {
    return $bL(this.g4, this.g5);
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_core_Usage(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bb)));
}
var $d_Lfairweir_core_Usage = new $TypeData().i($c_Lfairweir_core_Usage, "fairweir.core.Usage", ({
  bb: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_lab_Chart$Axes(maxWaitMs_$_lo, maxWaitMs_$_hi, maxSliceTokens_$_lo, maxSliceTokens_$_hi) {
  this.g8 = 0;
  this.g9 = 0;
  this.g6 = 0;
  this.g7 = 0;
  this.g8 = maxWaitMs_$_lo;
  this.g9 = maxWaitMs_$_hi;
  this.g6 = maxSliceTokens_$_lo;
  this.g7 = maxSliceTokens_$_hi;
}
$p = $c_Lfairweir_lab_Chart$Axes.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Chart$Axes;
/** @constructor */
function $h_Lfairweir_lab_Chart$Axes() {
}
$h_Lfairweir_lab_Chart$Axes.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 2054981);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.g8, this.g9));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.g6, this.g7));
  return $m_sr_Statics$().L(acc, 2);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_lab_Chart$Axes)) {
    var x_$_lo = this.g8;
    var x_$_hi = this.g9;
    var $x_1 = x$0;
    var x$1_$_lo = $x_1.g8;
    var x$1_$_hi = $x_1.g9;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.g6;
      var x$2_$_hi = this.g7;
      var $x_2 = x$0;
      var x$3_$_lo = $x_2.g6;
      var x$3_$_hi = $x_2.g7;
      return (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "Axes";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return $bL(this.g8, this.g9);
  }
  if ((n === 1)) {
    return $bL(this.g6, this.g7);
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_lab_Chart$Axes(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bc)));
}
var $d_Lfairweir_lab_Chart$Axes = new $TypeData().i($c_Lfairweir_lab_Chart$Axes, "fairweir.lab.Chart$Axes", ({
  bc: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_lab_Knob(id, label, min, max, step, get, set, show) {
  this.cn = null;
  this.gA = null;
  this.fG = 0;
  this.fF = 0;
  this.gB = 0;
  this.fE = null;
  this.fH = null;
  this.fI = null;
  this.cn = id;
  this.gA = label;
  this.fG = min;
  this.fF = max;
  this.gB = step;
  this.fE = get;
  this.fH = set;
  this.fI = show;
}
$p = $c_Lfairweir_lab_Knob.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Knob;
/** @constructor */
function $h_Lfairweir_lab_Knob() {
}
$h_Lfairweir_lab_Knob.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 2343574);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cn));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.gA));
  acc = $m_sr_Statics$().e(acc, this.fG);
  acc = $m_sr_Statics$().e(acc, this.fF);
  acc = $m_sr_Statics$().e(acc, this.gB);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fE));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fH));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fI));
  return $m_sr_Statics$().L(acc, 8);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_lab_Knob)) {
    if ((((((this.fG === x$0.fG) && (this.fF === x$0.fF)) && (this.gB === x$0.gB)) && (this.cn === x$0.cn)) && (this.gA === x$0.gA))) {
      var x = this.fE;
      var x$2 = x$0.fE;
      var $x_2 = ((x === null) ? (x$2 === null) : x.m(x$2));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$3 = this.fH;
      var x$4 = x$0.fH;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : (x$3 === x$4));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.fI;
      var x$6 = x$0.fI;
      return ((x$5 === null) ? (x$6 === null) : x$5.m(x$6));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 8;
});
$p.O = (function() {
  return "Knob";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.cn;
      break;
    }
    case 1: {
      return this.gA;
      break;
    }
    case 2: {
      return this.fG;
      break;
    }
    case 3: {
      return this.fF;
      break;
    }
    case 4: {
      return this.gB;
      break;
    }
    case 5: {
      return this.fE;
      break;
    }
    case 6: {
      return this.fH;
      break;
    }
    case 7: {
      return this.fI;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_lab_Knob(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bd)));
}
var $d_Lfairweir_lab_Knob = new $TypeData().i($c_Lfairweir_lab_Knob, "fairweir.lab.Knob", ({
  bd: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_lab_Preset(name, scenario) {
  this.ha = null;
  this.gD = null;
  this.ha = name;
  this.gD = scenario;
}
$p = $c_Lfairweir_lab_Preset.prototype = new $h_O();
$p.constructor = $c_Lfairweir_lab_Preset;
/** @constructor */
function $h_Lfairweir_lab_Preset() {
}
$h_Lfairweir_lab_Preset.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, 1055216836, true);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_lab_Preset)) {
    if ((this.ha === x$0.ha)) {
      var x = this.gD;
      var x$2 = x$0.gD;
      return ((x === null) ? (x$2 === null) : x.m(x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "Preset";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.ha;
  }
  if ((n === 1)) {
    return this.gD;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_lab_Preset(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.be)));
}
var $d_Lfairweir_lab_Preset = new $TypeData().i($c_Lfairweir_lab_Preset, "fairweir.lab.Preset", ({
  be: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_ChatPoint(arrivedAt_$_lo, arrivedAt_$_hi, waitMs_$_lo, waitMs_$_hi, answered) {
  this.fj = 0;
  this.fk = 0;
  this.ga = 0;
  this.gb = 0;
  this.eW = false;
  this.fj = arrivedAt_$_lo;
  this.fk = arrivedAt_$_hi;
  this.ga = waitMs_$_lo;
  this.gb = waitMs_$_hi;
  this.eW = answered;
}
$p = $c_Lfairweir_sim_ChatPoint.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_ChatPoint;
/** @constructor */
function $h_Lfairweir_sim_ChatPoint() {
}
$h_Lfairweir_sim_ChatPoint.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-684898056));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fj, this.fk));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.ga, this.gb));
  acc = $m_sr_Statics$().e(acc, (this.eW ? 1231 : 1237));
  return $m_sr_Statics$().L(acc, 3);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_ChatPoint)) {
    var x_$_lo = this.fj;
    var x_$_hi = this.fk;
    var $x_2 = x$0;
    var x$1_$_lo = $x_2.fj;
    var x$1_$_hi = $x_2.fk;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.ga;
      var x$2_$_hi = this.gb;
      var $x_3 = x$0;
      var x$3_$_lo = $x_3.ga;
      var x$3_$_hi = $x_3.gb;
      var $x_1 = (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return (this.eW === x$0.eW);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 3;
});
$p.O = (function() {
  return "ChatPoint";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return $bL(this.fj, this.fk);
      break;
    }
    case 1: {
      return $bL(this.ga, this.gb);
      break;
    }
    case 2: {
      return this.eW;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_ChatPoint(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bf)));
}
var $d_Lfairweir_sim_ChatPoint = new $TypeData().i($c_Lfairweir_sim_ChatPoint, "fairweir.sim.ChatPoint", ({
  bf: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Result(strategy, chat, batch, refusals, quotaUsed, chatPoints, served) {
  this.ef = null;
  this.aH = null;
  this.gE = null;
  this.gF = 0;
  this.hb = 0.0;
  this.eX = null;
  this.fJ = null;
  this.ef = strategy;
  this.aH = chat;
  this.gE = batch;
  this.gF = refusals;
  this.hb = quotaUsed;
  this.eX = chatPoints;
  this.fJ = served;
}
$p = $c_Lfairweir_sim_Result.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Result;
/** @constructor */
function $h_Lfairweir_sim_Result() {
}
$h_Lfairweir_sim_Result.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1850559427));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.ef));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.aH));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.gE));
  acc = $m_sr_Statics$().e(acc, this.gF);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.hb));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.eX));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.fJ));
  return $m_sr_Statics$().L(acc, 7);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Result)) {
    if (((this.gF === x$0.gF) && (this.hb === x$0.hb))) {
      var x = this.ef;
      var x$2 = x$0.ef;
      var $x_4 = ((x === null) ? (x$2 === null) : (x === x$2));
    } else {
      var $x_4 = false;
    }
    if ($x_4) {
      var x$3 = this.aH;
      var x$4 = x$0.aH;
      var $x_3 = ((x$3 === null) ? (x$4 === null) : x$3.m(x$4));
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$5 = this.gE;
      var x$6 = x$0.gE;
      var $x_2 = ((x$5 === null) ? (x$6 === null) : x$5.m(x$6));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$7 = this.eX;
      var x$8 = x$0.eX;
      var $x_1 = ((x$7 === null) ? (x$8 === null) : x$7.m(x$8));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$9 = this.fJ;
      var x$10 = x$0.fJ;
      return ((x$9 === null) ? (x$10 === null) : x$9.m(x$10));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 7;
});
$p.O = (function() {
  return "Result";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.ef;
      break;
    }
    case 1: {
      return this.aH;
      break;
    }
    case 2: {
      return this.gE;
      break;
    }
    case 3: {
      return this.gF;
      break;
    }
    case 4: {
      return this.hb;
      break;
    }
    case 5: {
      return this.eX;
      break;
    }
    case 6: {
      return this.fJ;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_Result(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bg)));
}
var $d_Lfairweir_sim_Result = new $TypeData().i($c_Lfairweir_sim_Result, "fairweir.sim.Result", ({
  bg: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Scenario(tokensPerMinute, burstSeconds, batchWorkers, batchTokens, chatPerMinute, chatTokens, chatWeight, batchWeight, durationMs_$_lo, durationMs_$_hi, maxWaitMs_$_lo, maxWaitMs_$_hi, seed_$_lo, seed_$_hi) {
  this.co = 0;
  this.cF = 0.0;
  this.dc = 0;
  this.da = 0;
  this.cG = 0;
  this.dd = 0;
  this.de = 0.0;
  this.db = 0.0;
  this.bO = 0;
  this.bP = 0;
  this.cL = 0;
  this.cM = 0;
  this.cN = 0;
  this.cO = 0;
  this.co = tokensPerMinute;
  this.cF = burstSeconds;
  this.dc = batchWorkers;
  this.da = batchTokens;
  this.cG = chatPerMinute;
  this.dd = chatTokens;
  this.de = chatWeight;
  this.db = batchWeight;
  this.bO = durationMs_$_lo;
  this.bP = durationMs_$_hi;
  this.cL = maxWaitMs_$_lo;
  this.cM = maxWaitMs_$_hi;
  this.cN = seed_$_lo;
  this.cO = seed_$_hi;
}
$p = $c_Lfairweir_sim_Scenario.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Scenario;
/** @constructor */
function $h_Lfairweir_sim_Scenario() {
}
$h_Lfairweir_sim_Scenario.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-710944848));
  acc = $m_sr_Statics$().e(acc, this.co);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.cF));
  acc = $m_sr_Statics$().e(acc, this.dc);
  acc = $m_sr_Statics$().e(acc, this.da);
  acc = $m_sr_Statics$().e(acc, this.cG);
  acc = $m_sr_Statics$().e(acc, this.dd);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.de));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().cQ(this.db));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.bO, this.bP));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.cL, this.cM));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.cN, this.cO));
  return $m_sr_Statics$().L(acc, 11);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Scenario)) {
    if (((((((((this.co === x$0.co) && (this.cF === x$0.cF)) && (this.dc === x$0.dc)) && (this.da === x$0.da)) && (this.cG === x$0.cG)) && (this.dd === x$0.dd)) && (this.de === x$0.de)) && (this.db === x$0.db))) {
      var x_$_lo = this.bO;
      var x_$_hi = this.bP;
      var $x_3 = x$0;
      var x$1_$_lo = $x_3.bO;
      var x$1_$_hi = $x_3.bP;
      var $x_2 = (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$2_$_lo = this.cL;
      var x$2_$_hi = this.cM;
      var $x_4 = x$0;
      var x$3_$_lo = $x_4.cL;
      var x$3_$_hi = $x_4.cM;
      var $x_1 = (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$4_$_lo = this.cN;
      var x$4_$_hi = this.cO;
      var $x_5 = x$0;
      var x$5_$_lo = $x_5.cN;
      var x$5_$_hi = $x_5.cO;
      return (((x$4_$_lo ^ x$5_$_lo) | (x$4_$_hi ^ x$5_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 11;
});
$p.O = (function() {
  return "Scenario";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.co;
      break;
    }
    case 1: {
      return this.cF;
      break;
    }
    case 2: {
      return this.dc;
      break;
    }
    case 3: {
      return this.da;
      break;
    }
    case 4: {
      return this.cG;
      break;
    }
    case 5: {
      return this.dd;
      break;
    }
    case 6: {
      return this.de;
      break;
    }
    case 7: {
      return this.db;
      break;
    }
    case 8: {
      return $bL(this.bO, this.bP);
      break;
    }
    case 9: {
      return $bL(this.cL, this.cM);
      break;
    }
    case 10: {
      return $bL(this.cN, this.cO);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_Scenario(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bh)));
}
var $d_Lfairweir_sim_Scenario = new $TypeData().i($c_Lfairweir_sim_Scenario, "fairweir.sim.Scenario", ({
  bh: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_ServedSlice(startMs_$_lo, startMs_$_hi, chatTokens_$_lo, chatTokens_$_hi, batchTokens_$_lo, batchTokens_$_hi) {
  this.gc = 0;
  this.gd = 0;
  this.fn = 0;
  this.fo = 0;
  this.fl = 0;
  this.fm = 0;
  this.gc = startMs_$_lo;
  this.gd = startMs_$_hi;
  this.fn = chatTokens_$_lo;
  this.fo = chatTokens_$_hi;
  this.fl = batchTokens_$_lo;
  this.fm = batchTokens_$_hi;
}
$p = $c_Lfairweir_sim_ServedSlice.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_ServedSlice;
/** @constructor */
function $h_Lfairweir_sim_ServedSlice() {
}
$h_Lfairweir_sim_ServedSlice.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 497155901);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.gc, this.gd));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fn, this.fo));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fl, this.fm));
  return $m_sr_Statics$().L(acc, 3);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_ServedSlice)) {
    var x_$_lo = this.gc;
    var x_$_hi = this.gd;
    var $x_2 = x$0;
    var x$1_$_lo = $x_2.gc;
    var x$1_$_hi = $x_2.gd;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.fn;
      var x$2_$_hi = this.fo;
      var $x_3 = x$0;
      var x$3_$_lo = $x_3.fn;
      var x$3_$_hi = $x_3.fo;
      var $x_1 = (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$4_$_lo = this.fl;
      var x$4_$_hi = this.fm;
      var $x_4 = x$0;
      var x$5_$_lo = $x_4.fl;
      var x$5_$_hi = $x_4.fm;
      return (((x$4_$_lo ^ x$5_$_lo) | (x$4_$_hi ^ x$5_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 3;
});
$p.O = (function() {
  return "ServedSlice";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return $bL(this.gc, this.gd);
      break;
    }
    case 1: {
      return $bL(this.fn, this.fo);
      break;
    }
    case 2: {
      return $bL(this.fl, this.fm);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_ServedSlice(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bi)));
}
var $d_Lfairweir_sim_ServedSlice = new $TypeData().i($c_Lfairweir_sim_ServedSlice, "fairweir.sim.ServedSlice", ({
  bi: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Outcome(request, waitMs_$_lo, waitMs_$_hi, answered) {
  this.eg = null;
  this.ge = 0;
  this.gf = 0;
  this.fK = false;
  this.eg = request;
  this.ge = waitMs_$_lo;
  this.gf = waitMs_$_hi;
  this.fK = answered;
}
$p = $c_Lfairweir_sim_Simulation$Outcome.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$Outcome;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Outcome() {
}
$h_Lfairweir_sim_Simulation$Outcome.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 558145330);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.eg));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.ge, this.gf));
  acc = $m_sr_Statics$().e(acc, (this.fK ? 1231 : 1237));
  return $m_sr_Statics$().L(acc, 3);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Simulation$Outcome)) {
    var x_$_lo = this.ge;
    var x_$_hi = this.gf;
    var $x_1 = x$0;
    var x$1_$_lo = $x_1.ge;
    var x$1_$_hi = $x_1.gf;
    if (((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0) && (this.fK === x$0.fK))) {
      var x$2 = this.eg;
      var x$2$1 = x$0.eg;
      return ((x$2 === null) ? (x$2$1 === null) : x$2.m(x$2$1));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 3;
});
$p.O = (function() {
  return "Outcome";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.eg;
      break;
    }
    case 1: {
      return $bL(this.ge, this.gf);
      break;
    }
    case 2: {
      return this.fK;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_Simulation$Outcome(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bm)));
}
var $d_Lfairweir_sim_Simulation$Outcome = new $TypeData().i($c_Lfairweir_sim_Simulation$Outcome, "fairweir.sim.Simulation$Outcome", ({
  bm: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Request(id_$_lo, id_$_hi, tenant, arrivedAt_$_lo, arrivedAt_$_hi, input_$_lo, input_$_hi, output_$_lo, output_$_hi) {
  this.fp = 0;
  this.fq = 0;
  this.cp = null;
  this.eE = 0;
  this.eF = 0;
  this.eG = 0;
  this.eH = 0;
  this.fr = 0;
  this.fs = 0;
  this.fp = id_$_lo;
  this.fq = id_$_hi;
  this.cp = tenant;
  this.eE = arrivedAt_$_lo;
  this.eF = arrivedAt_$_hi;
  this.eG = input_$_lo;
  this.eH = input_$_hi;
  this.fr = output_$_lo;
  this.fs = output_$_hi;
}
$p = $c_Lfairweir_sim_Simulation$Request.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$Request;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Request() {
}
$h_Lfairweir_sim_Simulation$Request.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1534621073));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fp, this.fq));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.cp));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.eE, this.eF));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.eG, this.eH));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.fr, this.fs));
  return $m_sr_Statics$().L(acc, 5);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Simulation$Request)) {
    var x_$_lo = this.fp;
    var x_$_hi = this.fq;
    var $x_4 = x$0;
    var x$1_$_lo = $x_4.fp;
    var x$1_$_hi = $x_4.fq;
    if ((((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0)) {
      var x$2_$_lo = this.eE;
      var x$2_$_hi = this.eF;
      var $x_5 = x$0;
      var x$3_$_lo = $x_5.eE;
      var x$3_$_hi = $x_5.eF;
      var $x_3 = (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$4_$_lo = this.eG;
      var x$4_$_hi = this.eH;
      var $x_6 = x$0;
      var x$5_$_lo = $x_6.eG;
      var x$5_$_hi = $x_6.eH;
      var $x_2 = (((x$4_$_lo ^ x$5_$_lo) | (x$4_$_hi ^ x$5_$_hi)) === 0);
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$6_$_lo = this.fr;
      var x$6_$_hi = this.fs;
      var $x_7 = x$0;
      var x$7_$_lo = $x_7.fr;
      var x$7_$_hi = $x_7.fs;
      var $x_1 = (((x$6_$_lo ^ x$7_$_lo) | (x$6_$_hi ^ x$7_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return (this.cp === x$0.cp);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 5;
});
$p.O = (function() {
  return "Request";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return $bL(this.fp, this.fq);
      break;
    }
    case 1: {
      return this.cp;
      break;
    }
    case 2: {
      return $bL(this.eE, this.eF);
      break;
    }
    case 3: {
      return $bL(this.eG, this.eH);
      break;
    }
    case 4: {
      return $bL(this.fr, this.fs);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
$p.ih = (function() {
  var x_$_lo = this.eG;
  var x_$_hi = this.eH;
  var x$1_$_lo = this.fr;
  var x$1_$_hi = this.fs;
  var lo = ((x_$_lo + x$1_$_lo) | 0);
  var hi = ((((x_$_hi + x$1_$_hi) | 0) + (((lo >>> 0) < (x_$_lo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
});
function $isArrayOf_Lfairweir_sim_Simulation$Request(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bn)));
}
var $d_Lfairweir_sim_Simulation$Request = new $TypeData().i($c_Lfairweir_sim_Simulation$Request, "fairweir.sim.Simulation$Request", ({
  bn: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_TenantResult(answered, failed, p50WaitMs_$_lo, p50WaitMs_$_hi, p95WaitMs_$_lo, p95WaitMs_$_hi) {
  this.df = 0;
  this.c5 = 0;
  this.hX = 0;
  this.hY = 0;
  this.eI = 0;
  this.eJ = 0;
  this.df = answered;
  this.c5 = failed;
  this.hX = p50WaitMs_$_lo;
  this.hY = p50WaitMs_$_hi;
  this.eI = p95WaitMs_$_lo;
  this.eJ = p95WaitMs_$_hi;
}
$p = $c_Lfairweir_sim_TenantResult.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_TenantResult;
/** @constructor */
function $h_Lfairweir_sim_TenantResult() {
}
$h_Lfairweir_sim_TenantResult.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, (-1765258873));
  acc = $m_sr_Statics$().e(acc, this.df);
  acc = $m_sr_Statics$().e(acc, this.c5);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.hX, this.hY));
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().aF(this.eI, this.eJ));
  return $m_sr_Statics$().L(acc, 4);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_TenantResult)) {
    if (((this.df === x$0.df) && (this.c5 === x$0.c5))) {
      var x_$_lo = this.hX;
      var x_$_hi = this.hY;
      var $x_2 = x$0;
      var x$1_$_lo = $x_2.hX;
      var x$1_$_hi = $x_2.hY;
      var $x_1 = (((x_$_lo ^ x$1_$_lo) | (x_$_hi ^ x$1_$_hi)) === 0);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$2_$_lo = this.eI;
      var x$2_$_hi = this.eJ;
      var $x_3 = x$0;
      var x$3_$_lo = $x_3.eI;
      var x$3_$_hi = $x_3.eJ;
      return (((x$2_$_lo ^ x$3_$_lo) | (x$2_$_hi ^ x$3_$_hi)) === 0);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 4;
});
$p.O = (function() {
  return "TenantResult";
});
$p.N = (function(n) {
  switch (n) {
    case 0: {
      return this.df;
      break;
    }
    case 1: {
      return this.c5;
      break;
    }
    case 2: {
      return $bL(this.hX, this.hY);
      break;
    }
    case 3: {
      return $bL(this.eI, this.eJ);
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
    }
  }
});
function $isArrayOf_Lfairweir_sim_TenantResult(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bo)));
}
var $d_Lfairweir_sim_TenantResult = new $TypeData().i($c_Lfairweir_sim_TenantResult, "fairweir.sim.TenantResult", ({
  bo: 1,
  c: 1,
  q: 1,
  a: 1
}));
class $c_jl_AssertionError extends $c_jl_Error {
  constructor(detailMessage) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, String(detailMessage), true, true);
  }
}
var $d_jl_AssertionError = new $TypeData().i($c_jl_AssertionError, "java.lang.AssertionError", ({
  d1: 1,
  d8: 1,
  N: 1,
  a: 1
}));
function $f_jl_Boolean__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Boolean__hashCode__I($thiz) {
  return ($thiz ? 1231 : 1237);
}
function $f_jl_Boolean__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Boolean__compareTo__O__I($thiz, o) {
  return ((($thiz | 0) - (o | 0)) | 0);
}
var $d_jl_Boolean = new $TypeData().i(0, "java.lang.Boolean", ({
  d2: 1,
  a: 1,
  a5: 1,
  a6: 1
}), ((x) => ((typeof x) === "boolean")));
function $f_jl_Character__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Character__equals__O__Z($thiz, that) {
  return ((that instanceof $Char) && ($thiz === that.c));
}
function $f_jl_Character__toString__T($thiz) {
  return $cToS($thiz);
}
function $f_jl_Character__compareTo__O__I($thiz, o) {
  return (($thiz - o.c) | 0);
}
function $isArrayOf_jl_Character(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bp)));
}
var $d_jl_Character = new $TypeData().i(0, "java.lang.Character", ({
  bp: 1,
  a: 1,
  a5: 1,
  a6: 1
}), ((x) => (x instanceof $Char)));
function $ct_jl_RuntimeException__T__($thiz, s) {
  $ct_jl_Throwable__T__Z__Z__($thiz, s, true, true);
  return $thiz;
}
class $c_jl_RuntimeException extends $c_jl_Exception {
}
var $d_jl_RuntimeException = new $TypeData().i($c_jl_RuntimeException, "java.lang.RuntimeException", ({
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $ct_jl_StringBuilder__($thiz) {
  $thiz.v = "";
  return $thiz;
}
function $ct_jl_StringBuilder__T__($thiz, str) {
  $ct_jl_StringBuilder__($thiz);
  $thiz.v = str;
  return $thiz;
}
/** @constructor */
function $c_jl_StringBuilder() {
  this.v = null;
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.ov = (function(str) {
  var str$1 = $m_jl_String$().pL(str, 0, str.a.length);
  this.v = (("" + this.v) + str$1);
  return this;
});
$p.t = (function() {
  return this.v;
});
$p.k = (function() {
  return this.v.length;
});
$p.mu = (function(index) {
  return this.v.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  dk: 1,
  aO: 1,
  cY: 1,
  a: 1
}));
/** @constructor */
function $c_ju_internal_GenericArrayOps$ByteArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ByteArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ByteArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ByteArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ByteArrayOps$.prototype = $p;
$p.B = (function(o1, o2) {
  return (((o1 | 0) - (o2 | 0)) | 0);
});
$p.dS = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.ck = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ByteArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ByteArrayOps$, "java.util.internal.GenericArrayOps$ByteArrayOps$", ({
  du: 1,
  ar: 1,
  av: 1,
  A: 1
}));
var $n_ju_internal_GenericArrayOps$ByteArrayOps$;
function $m_ju_internal_GenericArrayOps$ByteArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ByteArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ByteArrayOps$ = new $c_ju_internal_GenericArrayOps$ByteArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ByteArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$CharArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$CharArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$CharArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$CharArrayOps$() {
}
$h_ju_internal_GenericArrayOps$CharArrayOps$.prototype = $p;
$p.B = (function(o1, o2) {
  return (($uC(o1) - $uC(o2)) | 0);
});
$p.dS = (function(a, i, v) {
  var v$1 = $uC(v);
  a.a[i] = v$1;
});
$p.ck = (function(a, i) {
  return $bC(a.a[i]);
});
var $d_ju_internal_GenericArrayOps$CharArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$CharArrayOps$, "java.util.internal.GenericArrayOps$CharArrayOps$", ({
  dv: 1,
  ar: 1,
  av: 1,
  A: 1
}));
var $n_ju_internal_GenericArrayOps$CharArrayOps$;
function $m_ju_internal_GenericArrayOps$CharArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$CharArrayOps$)) {
    $n_ju_internal_GenericArrayOps$CharArrayOps$ = new $c_ju_internal_GenericArrayOps$CharArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$CharArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$IntArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$IntArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$IntArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$IntArrayOps$() {
}
$h_ju_internal_GenericArrayOps$IntArrayOps$.prototype = $p;
$p.B = (function(o1, o2) {
  var x = (o1 | 0);
  var y = (o2 | 0);
  return ((((x > y) | 0) - ((x < y) | 0)) | 0);
});
$p.dS = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.ck = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$IntArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$IntArrayOps$, "java.util.internal.GenericArrayOps$IntArrayOps$", ({
  dw: 1,
  ar: 1,
  av: 1,
  A: 1
}));
var $n_ju_internal_GenericArrayOps$IntArrayOps$;
function $m_ju_internal_GenericArrayOps$IntArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$IntArrayOps$)) {
    $n_ju_internal_GenericArrayOps$IntArrayOps$ = new $c_ju_internal_GenericArrayOps$IntArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$IntArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$LongArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$LongArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$LongArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$LongArrayOps$() {
}
$h_ju_internal_GenericArrayOps$LongArrayOps$.prototype = $p;
$p.B = (function(o1, o2) {
  var $x_1 = $uJ(o1);
  var x_$_lo = $x_1.l;
  var x_$_hi = $x_1.h;
  var $x_2 = $uJ(o2);
  var y_$_lo = $x_2.l;
  var y_$_hi = $x_2.h;
  return ((x_$_hi === y_$_hi) ? (((((x_$_lo >>> 0) > (y_$_lo >>> 0)) | 0) - (((x_$_lo >>> 0) < (y_$_lo >>> 0)) | 0)) | 0) : ((((x_$_hi > y_$_hi) | 0) - ((x_$_hi < y_$_hi) | 0)) | 0));
});
$p.dS = (function(a, i, v) {
  var $x_1 = $uJ(v);
  var v$1_$_lo = $x_1.l;
  var v$1_$_hi = $x_1.h;
  var $x_2 = a.a;
  var $x_3 = (i << 1);
  $x_2[$x_3] = v$1_$_lo;
  $x_2[(($x_3 + 1) | 0)] = v$1_$_hi;
});
$p.ck = (function(a, i) {
  var $x_1 = a.a;
  var $x_2 = (i << 1);
  return $bL($x_1[$x_2], $x_1[(($x_2 + 1) | 0)]);
});
var $d_ju_internal_GenericArrayOps$LongArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$LongArrayOps$, "java.util.internal.GenericArrayOps$LongArrayOps$", ({
  dx: 1,
  ar: 1,
  av: 1,
  A: 1
}));
var $n_ju_internal_GenericArrayOps$LongArrayOps$;
function $m_ju_internal_GenericArrayOps$LongArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$LongArrayOps$)) {
    $n_ju_internal_GenericArrayOps$LongArrayOps$ = new $c_ju_internal_GenericArrayOps$LongArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$LongArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$ShortArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ShortArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ShortArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ShortArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ShortArrayOps$.prototype = $p;
$p.B = (function(o1, o2) {
  return (((o1 | 0) - (o2 | 0)) | 0);
});
$p.dS = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.ck = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ShortArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ShortArrayOps$, "java.util.internal.GenericArrayOps$ShortArrayOps$", ({
  dz: 1,
  ar: 1,
  av: 1,
  A: 1
}));
var $n_ju_internal_GenericArrayOps$ShortArrayOps$;
function $m_ju_internal_GenericArrayOps$ShortArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ShortArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ShortArrayOps$ = new $c_ju_internal_GenericArrayOps$ShortArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ShortArrayOps$;
}
/** @constructor */
function $c_sc_AbstractIterator() {
}
$p = $c_sc_AbstractIterator.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterator;
/** @constructor */
function $h_sc_AbstractIterator() {
}
$h_sc_AbstractIterator.prototype = $p;
$p.q = (function() {
  return (-1);
});
$p.dQ = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.ec = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.bb = (function(dest, start, n) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, dest, start, n);
});
$p.e9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.d = (function() {
  return this;
});
$p.eK = (function(xs) {
  return $f_sc_Iterator__concat__F0__sc_Iterator(this, xs);
});
$p.eL = (function(n) {
  return this.h3(n, (-1));
});
$p.h3 = (function(from, until) {
  return $f_sc_Iterator__sliceIterator__I__I__sc_Iterator(this, from, until);
});
$p.t = (function() {
  return "<iterator>";
});
/** @constructor */
function $c_sc_Iterable$() {
  this.fO = null;
  $ct_sc_IterableFactory$Delegate__sc_IterableFactory__(this, $m_sci_Iterable$());
}
$p = $c_sc_Iterable$.prototype = new $h_sc_IterableFactory$Delegate();
$p.constructor = $c_sc_Iterable$;
/** @constructor */
function $h_sc_Iterable$() {
}
$h_sc_Iterable$.prototype = $p;
var $d_sc_Iterable$ = new $TypeData().i($c_sc_Iterable$, "scala.collection.Iterable$", ({
  e9: 1,
  aS: 1,
  a: 1,
  G: 1
}));
var $n_sc_Iterable$;
function $m_sc_Iterable$() {
  if ((!$n_sc_Iterable$)) {
    $n_sc_Iterable$ = new $c_sc_Iterable$();
  }
  return $n_sc_Iterable$;
}
/** @constructor */
function $c_sc_Map$() {
  this.hq = null;
  this.lD = null;
  this.lE = null;
  $ct_sc_MapFactory$Delegate__sc_MapFactory__(this, $m_sci_Map$());
  $n_sc_Map$ = this;
  this.lD = $ct_O__(new $c_O());
  this.lE = new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.lD));
}
$p = $c_sc_Map$.prototype = new $h_sc_MapFactory$Delegate();
$p.constructor = $c_sc_Map$;
/** @constructor */
function $h_sc_Map$() {
}
$h_sc_Map$.prototype = $p;
var $d_sc_Map$ = new $TypeData().i($c_sc_Map$, "scala.collection.Map$", ({
  en: 1,
  bE: 1,
  a: 1,
  ay: 1
}));
var $n_sc_Map$;
function $m_sc_Map$() {
  if ((!$n_sc_Map$)) {
    $n_sc_Map$ = new $c_sc_Map$();
  }
  return $n_sc_Map$;
}
function $ct_sc_SeqFactory$Delegate__sc_SeqFactory__($thiz, delegate) {
  $thiz.fQ = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqFactory$Delegate() {
  this.fQ = null;
}
$p = $c_sc_SeqFactory$Delegate.prototype = new $h_O();
$p.constructor = $c_sc_SeqFactory$Delegate;
/** @constructor */
function $h_sc_SeqFactory$Delegate() {
}
$h_sc_SeqFactory$Delegate.prototype = $p;
$p.p0 = (function() {
  return this.fQ.cc();
});
$p.jc = (function(it) {
  return this.fQ.aM(it);
});
$p.X = (function() {
  return this.fQ.X();
});
$p.cc = (function() {
  return this.p0();
});
$p.aM = (function(source) {
  return this.jc(source);
});
function $f_sc_SeqOps__sorted__s_math_Ordering__O($thiz, ord) {
  var len = $thiz.k();
  var b = $thiz.gq();
  if ((len === 1)) {
    b.aa($thiz.w());
  } else if ((len > 1)) {
    b.bj(len);
    var arr = new $ac_O(len);
    $thiz.bb(arr, 0, 2147483647);
    $m_ju_Arrays$().h4(arr, ord);
    var i = 0;
    while ((i < len)) {
      b.aa(arr.a[i]);
      i = ((1 + i) | 0);
    }
  }
  return b.aS();
}
function $f_sc_SeqOps__sortBy__F1__s_math_Ordering__O($thiz, f, ord) {
  return $thiz.bR(new $c_s_math_Ordering$$anon$1(f, ord));
}
function $f_sc_SeqOps__isEmpty__Z($thiz) {
  return ($thiz.bs(0) === 0);
}
function $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  var thisKnownSize = $thiz.q();
  if ((thisKnownSize !== (-1))) {
    var thatKnownSize = that.q();
    if ((thatKnownSize !== (-1))) {
      if ((thisKnownSize !== thatKnownSize)) {
        return false;
      }
      if ((thisKnownSize === 0)) {
        return true;
      }
    }
  }
  return $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz.d(), that);
}
function $f_sc_StrictOptimizedIterableOps__map__F1__O($thiz, f) {
  var b = $thiz.aN().X();
  var it = $thiz.d();
  while (it.n()) {
    b.aa(f.l(it.f()));
  }
  return b.aS();
}
function $f_sc_StrictOptimizedIterableOps__zipWithIndex__O($thiz) {
  var b = $thiz.aN().X();
  var i = 0;
  var it = $thiz.d();
  while (it.n()) {
    b.aa($ct_T2__O__O__(new $c_T2(), it.f(), i));
    i = ((1 + i) | 0);
  }
  return b.aS();
}
/** @constructor */
function $c_sci_Iterable$() {
  this.fO = null;
  $ct_sc_IterableFactory$Delegate__sc_IterableFactory__(this, $m_sci_List$());
}
$p = $c_sci_Iterable$.prototype = new $h_sc_IterableFactory$Delegate();
$p.constructor = $c_sci_Iterable$;
/** @constructor */
function $h_sci_Iterable$() {
}
$h_sci_Iterable$.prototype = $p;
$p.pg = (function(it) {
  return ($is_sci_Iterable(it) ? it : $c_sc_IterableFactory$Delegate.prototype.aM.call(this, it));
});
$p.aM = (function(it) {
  return this.pg(it);
});
var $d_sci_Iterable$ = new $TypeData().i($c_sci_Iterable$, "scala.collection.immutable.Iterable$", ({
  eM: 1,
  aS: 1,
  a: 1,
  G: 1
}));
var $n_sci_Iterable$;
function $m_sci_Iterable$() {
  if ((!$n_sci_Iterable$)) {
    $n_sci_Iterable$ = new $c_sci_Iterable$();
  }
  return $n_sci_Iterable$;
}
/** @constructor */
function $c_sci_LazyList$() {
  this.ad = null;
  $n_sci_LazyList$ = this;
  this.ad = $ct_sci_LazyList__O__(new $c_sci_LazyList(), $m_sci_LazyList$EmptyMarker$());
}
$p = $c_sci_LazyList$.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$;
/** @constructor */
function $h_sci_LazyList$() {
}
$h_sci_LazyList$.prototype = $p;
$p.qe = (function(ll, n) {
  return $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c(((restRef, iRef) => (() => {
    var rest = restRef.eA;
    var i = iRef.iR;
    while (((i > 0) && (!($p_sci_LazyList__evaluated__sci_LazyList(rest) === $m_sci_LazyList$().ad)))) {
      rest = rest.bt();
      restRef.eA = rest;
      i = ((i - 1) | 0);
      iRef.iR = i;
    }
    return rest;
  }))(new $c_sr_ObjectRef(ll), new $c_sr_IntRef(n))));
});
$p.kx = (function(coll) {
  return ((coll instanceof $c_sci_LazyList) ? coll : ((coll.q() === 0) ? this.ad : $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.kS(coll.d()))))));
});
$p.nc = (function(it, suffix) {
  return (it.n() ? $ct_sci_LazyList__O__sci_LazyList__(new $c_sci_LazyList(), it.f(), $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.nc(it, suffix))))) : suffix.b6());
});
$p.kS = (function(it) {
  return (it.n() ? $ct_sci_LazyList__O__sci_LazyList__(new $c_sci_LazyList(), it.f(), $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.kS(it))))) : this.ad);
});
$p.X = (function() {
  return new $c_sci_LazyList$LazyBuilder();
});
$p.aM = (function(source) {
  return this.kx(source);
});
$p.cc = (function() {
  return this.ad;
});
var $d_sci_LazyList$ = new $TypeData().i($c_sci_LazyList$, "scala.collection.immutable.LazyList$", ({
  eN: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_sci_LazyList$;
function $m_sci_LazyList$() {
  if ((!$n_sci_LazyList$)) {
    $n_sci_LazyList$ = new $c_sci_LazyList$();
  }
  return $n_sci_LazyList$;
}
/** @constructor */
function $c_scm_Builder$$anon$1(f$2, outer) {
  this.lY = null;
  this.hD = null;
  this.lY = f$2;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.hD = outer;
}
$p = $c_scm_Builder$$anon$1.prototype = new $h_O();
$p.constructor = $c_scm_Builder$$anon$1;
/** @constructor */
function $h_scm_Builder$$anon$1() {
}
$h_scm_Builder$$anon$1.prototype = $p;
$p.oo = (function(x) {
  this.hD.aa(x);
  return this;
});
$p.od = (function(xs) {
  this.hD.bq(xs);
  return this;
});
$p.bj = (function(size) {
  this.hD.bj(size);
});
$p.aS = (function() {
  return this.lY.l(this.hD.aS());
});
$p.aa = (function(elem) {
  return this.oo(elem);
});
$p.bq = (function(elems) {
  return this.od(elems);
});
var $d_scm_Builder$$anon$1 = new $TypeData().i($c_scm_Builder$$anon$1, "scala.collection.mutable.Builder$$anon$1", ({
  fF: 1,
  C: 1,
  D: 1,
  K: 1
}));
function $ct_scm_GrowableBuilder__scm_Growable__($thiz, elems) {
  $thiz.e5 = elems;
  return $thiz;
}
/** @constructor */
function $c_scm_GrowableBuilder() {
  this.e5 = null;
}
$p = $c_scm_GrowableBuilder.prototype = new $h_O();
$p.constructor = $c_scm_GrowableBuilder;
/** @constructor */
function $h_scm_GrowableBuilder() {
}
$h_scm_GrowableBuilder.prototype = $p;
$p.bj = (function(size) {
});
$p.op = (function(elem) {
  this.e5.aa(elem);
  return this;
});
$p.oe = (function(xs) {
  this.e5.bq(xs);
  return this;
});
$p.aS = (function() {
  return this.e5;
});
$p.aa = (function(elem) {
  return this.op(elem);
});
$p.bq = (function(elems) {
  return this.oe(elems);
});
var $d_scm_GrowableBuilder = new $TypeData().i($c_scm_GrowableBuilder, "scala.collection.mutable.GrowableBuilder", ({
  aK: 1,
  C: 1,
  D: 1,
  K: 1
}));
/** @constructor */
function $c_scm_Iterable$() {
  this.fO = null;
  $ct_sc_IterableFactory$Delegate__sc_IterableFactory__(this, $m_scm_ArrayBuffer$());
}
$p = $c_scm_Iterable$.prototype = new $h_sc_IterableFactory$Delegate();
$p.constructor = $c_scm_Iterable$;
/** @constructor */
function $h_scm_Iterable$() {
}
$h_scm_Iterable$.prototype = $p;
var $d_scm_Iterable$ = new $TypeData().i($c_scm_Iterable$, "scala.collection.mutable.Iterable$", ({
  fQ: 1,
  aS: 1,
  a: 1,
  G: 1
}));
var $n_scm_Iterable$;
function $m_scm_Iterable$() {
  if ((!$n_scm_Iterable$)) {
    $n_scm_Iterable$ = new $c_scm_Iterable$();
  }
  return $n_scm_Iterable$;
}
/** @constructor */
function $c_scm_Map$() {
  this.hq = null;
  $ct_sc_MapFactory$Delegate__sc_MapFactory__(this, $m_scm_HashMap$());
}
$p = $c_scm_Map$.prototype = new $h_sc_MapFactory$Delegate();
$p.constructor = $c_scm_Map$;
/** @constructor */
function $h_scm_Map$() {
}
$h_scm_Map$.prototype = $p;
var $d_scm_Map$ = new $TypeData().i($c_scm_Map$, "scala.collection.mutable.Map$", ({
  fT: 1,
  bE: 1,
  a: 1,
  ay: 1
}));
var $n_scm_Map$;
function $m_scm_Map$() {
  if ((!$n_scm_Map$)) {
    $n_scm_Map$ = new $c_scm_Map$();
  }
  return $n_scm_Map$;
}
function $f_sr_EnumValue__productElement__I__O($thiz, n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
}
/** @constructor */
function $c_s_util_Either() {
}
$p = $c_s_util_Either.prototype = new $h_O();
$p.constructor = $c_s_util_Either;
/** @constructor */
function $h_s_util_Either() {
}
$h_s_util_Either.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
/** @constructor */
function $c_Lfairweir_core_Rejection() {
}
$p = $c_Lfairweir_core_Rejection.prototype = new $h_O();
$p.constructor = $c_Lfairweir_core_Rejection;
/** @constructor */
function $h_Lfairweir_core_Rejection() {
}
$h_Lfairweir_core_Rejection.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event() {
}
$p = $c_Lfairweir_sim_Simulation$Event.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Simulation$Event;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event() {
}
$h_Lfairweir_sim_Simulation$Event.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
function $ct_Lfairweir_sim_Strategy__T__($thiz, label) {
  $thiz.gJ = label;
  return $thiz;
}
/** @constructor */
function $c_Lfairweir_sim_Strategy() {
  this.gJ = null;
}
$p = $c_Lfairweir_sim_Strategy.prototype = new $h_O();
$p.constructor = $c_Lfairweir_sim_Strategy;
/** @constructor */
function $h_Lfairweir_sim_Strategy() {
}
$h_Lfairweir_sim_Strategy.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
var $d_Lfairweir_sim_Strategy = new $TypeData().i(0, "fairweir.sim.Strategy", ({
  aH: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1
}));
class $c_jl_ArithmeticException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, s, true, true);
  }
}
var $d_jl_ArithmeticException = new $TypeData().i($c_jl_ArithmeticException, "java.lang.ArithmeticException", ({
  cZ: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $f_jl_Byte__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Byte__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Byte__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Byte__compareTo__O__I($thiz, o) {
  return (($thiz - o) | 0);
}
var $d_jl_Byte = new $TypeData().i(0, "java.lang.Byte", ({
  d3: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1
}), ((x) => $isByte(x)));
function $isArrayOf_jl_ClassCastException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.d6)));
}
function $ct_jl_IllegalArgumentException__T__($thiz, s) {
  $ct_jl_Throwable__T__Z__Z__($thiz, s, true, true);
  return $thiz;
}
function $ct_jl_IllegalArgumentException__($thiz) {
  $ct_jl_Throwable__T__Z__Z__($thiz, null, true, true);
  return $thiz;
}
class $c_jl_IllegalArgumentException extends $c_jl_RuntimeException {
}
var $d_jl_IllegalArgumentException = new $TypeData().i($c_jl_IllegalArgumentException, "java.lang.IllegalArgumentException", ({
  aP: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
class $c_jl_IllegalStateException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, s, true, true);
  }
}
var $d_jl_IllegalStateException = new $TypeData().i($c_jl_IllegalStateException, "java.lang.IllegalStateException", ({
  da: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $ct_jl_IndexOutOfBoundsException__T__($thiz, s) {
  $ct_jl_Throwable__T__Z__Z__($thiz, s, true, true);
  return $thiz;
}
function $ct_jl_IndexOutOfBoundsException__I__($thiz, index) {
  $ct_jl_Throwable__T__Z__Z__($thiz, ("Index out of range: " + index), true, true);
  return $thiz;
}
class $c_jl_IndexOutOfBoundsException extends $c_jl_RuntimeException {
}
var $d_jl_IndexOutOfBoundsException = new $TypeData().i($c_jl_IndexOutOfBoundsException, "java.lang.IndexOutOfBoundsException", ({
  br: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $ct_jl_NullPointerException__T__($thiz, s) {
  $ct_jl_Throwable__T__Z__Z__($thiz, s, true, true);
  return $thiz;
}
function $ct_jl_NullPointerException__($thiz) {
  $ct_jl_Throwable__T__Z__Z__($thiz, null, true, true);
  return $thiz;
}
class $c_jl_NullPointerException extends $c_jl_RuntimeException {
}
var $d_jl_NullPointerException = new $TypeData().i($c_jl_NullPointerException, "java.lang.NullPointerException", ({
  de: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $isArrayOf_jl_SecurityException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.dg)));
}
function $f_jl_Short__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Short__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Short__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Short__compareTo__O__I($thiz, o) {
  return (($thiz - o) | 0);
}
var $d_jl_Short = new $TypeData().i(0, "java.lang.Short", ({
  dh: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1
}), ((x) => $isShort(x)));
class $c_jl_UnsupportedOperationException extends $c_jl_RuntimeException {
  constructor(message) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, message, true, true);
  }
}
var $d_jl_UnsupportedOperationException = new $TypeData().i($c_jl_UnsupportedOperationException, "java.lang.UnsupportedOperationException", ({
  dm: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
class $c_ju_ConcurrentModificationException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, s, true, true);
  }
}
var $d_ju_ConcurrentModificationException = new $TypeData().i($c_ju_ConcurrentModificationException, "java.util.ConcurrentModificationException", ({
  ds: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
class $c_ju_NoSuchElementException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, s, true, true);
  }
}
var $d_ju_NoSuchElementException = new $TypeData().i($c_ju_NoSuchElementException, "java.util.NoSuchElementException", ({
  dt: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $p_s_MatchError__objString__T($thiz) {
  if ((!$thiz.lp)) {
    if (($thiz.iu === null)) {
      var $x_1 = "null";
    } else {
      var this$1 = $thiz.iu;
      var cls = $objectGetClass(this$1);
      var ofClass = ((cls === null) ? "of a JS class" : ("of class " + cls.P.N));
      try {
        var $x_1 = (((String($thiz.iu) + " (") + ofClass) + ")");
      } catch (e) {
        var $x_1 = ("an instance " + ofClass);
      }
    }
    $thiz.lo = $x_1;
    $thiz.lp = true;
  }
  return $thiz.lo;
}
class $c_s_MatchError extends $c_jl_RuntimeException {
  constructor(obj) {
    super();
    this.iu = null;
    this.lo = null;
    this.lp = false;
    this.iu = obj;
    $ct_jl_Throwable__T__Z__Z__(this, null, true, true);
  }
  jf() {
    return $p_s_MatchError__objString__T(this);
  }
}
var $d_s_MatchError = new $TypeData().i($c_s_MatchError, "scala.MatchError", ({
  dQ: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
/** @constructor */
function $c_s_Option() {
}
$p = $c_s_Option.prototype = new $h_O();
$p.constructor = $c_s_Option;
/** @constructor */
function $h_s_Option() {
}
$h_s_Option.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.g = (function() {
  return (this === $m_s_None$());
});
$p.q = (function() {
  return ((!this.g()) | 0);
});
$p.d = (function() {
  return (this.g() ? $m_sc_Iterator$().C : new $c_sc_Iterator$$anon$20(this.a4()));
});
/** @constructor */
function $c_s_Product$$anon$1(outer) {
  this.hj = 0;
  this.lr = 0;
  this.lq = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.lq = outer;
  this.hj = 0;
  this.lr = outer.M();
}
$p = $c_s_Product$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_s_Product$$anon$1;
/** @constructor */
function $h_s_Product$$anon$1() {
}
$h_s_Product$$anon$1.prototype = $p;
$p.n = (function() {
  return (this.hj < this.lr);
});
$p.f = (function() {
  var result = this.lq.N(this.hj);
  this.hj = ((1 + this.hj) | 0);
  return result;
});
var $d_s_Product$$anon$1 = new $TypeData().i($c_s_Product$$anon$1, "scala.Product$$anon$1", ({
  dU: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $ct_T2__O__O__($thiz, _1, _2) {
  $thiz.jB = _1;
  $thiz.jC = _2;
  return $thiz;
}
/** @constructor */
function $c_T2() {
  this.jB = null;
  this.jC = null;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.M = (function() {
  return 2;
});
$p.N = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.J = (function() {
  return this.jB;
});
$p.D = (function() {
  return this.jC;
});
$p.t = (function() {
  return (((("(" + String(this.J())) + ",") + String(this.D())) + ")");
});
$p.O = (function() {
  return "Tuple2";
});
$p.at = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, (-116390334), true);
});
$p.m = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_T2) && ($m_sr_BoxesRunTime$().o(this.J(), x$1.J()) && $m_sr_BoxesRunTime$().o(this.D(), x$1.D()))));
});
$p.j2 = (function() {
  return $uJ(this.J());
});
$p.j3 = (function() {
  return $uJ(this.D());
});
function $isArrayOf_T2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aR)));
}
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  aR: 1,
  bv: 1,
  q: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_T3(_1, _2, _3) {
  this.eh = null;
  this.fL = null;
  this.fM = null;
  this.eh = _1;
  this.fL = _2;
  this.fM = _3;
}
$p = $c_T3.prototype = new $h_O();
$p.constructor = $c_T3;
/** @constructor */
function $h_T3() {
}
$h_T3.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.M = (function() {
  return 3;
});
$p.N = (function(n) {
  return $f_s_Product3__productElement__I__O(this, n);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, (-192629203), true);
});
$p.m = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_T3) && (($m_sr_BoxesRunTime$().o(this.eh, x$0.eh) && $m_sr_BoxesRunTime$().o(this.fL, x$0.fL)) && $m_sr_BoxesRunTime$().o(this.fM, x$0.fM))));
});
$p.O = (function() {
  return "Tuple3";
});
$p.t = (function() {
  return (((((("(" + String(this.eh)) + ",") + String(this.fL)) + ",") + String(this.fM)) + ")");
});
function $isArrayOf_T3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bx)));
}
var $d_T3 = new $TypeData().i($c_T3, "scala.Tuple3", ({
  bx: 1,
  c: 1,
  q: 1,
  dW: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ClassTagSeqFactory$AnySeqDelegate(delegate) {
  this.hl = null;
  $ct_sc_ClassTagIterableFactory$AnyIterableDelegate__sc_ClassTagIterableFactory__(this, delegate);
}
$p = $c_sc_ClassTagSeqFactory$AnySeqDelegate.prototype = new $h_sc_ClassTagIterableFactory$AnyIterableDelegate();
$p.constructor = $c_sc_ClassTagSeqFactory$AnySeqDelegate;
/** @constructor */
function $h_sc_ClassTagSeqFactory$AnySeqDelegate() {
}
$h_sc_ClassTagSeqFactory$AnySeqDelegate.prototype = $p;
var $d_sc_ClassTagSeqFactory$AnySeqDelegate = new $TypeData().i($c_sc_ClassTagSeqFactory$AnySeqDelegate, "scala.collection.ClassTagSeqFactory$AnySeqDelegate", ({
  e4: 1,
  e3: 1,
  a: 1,
  G: 1,
  U: 1
}));
function $f_sc_IndexedSeqOps__map__F1__O($thiz, f) {
  return $thiz.aN().aM(new $c_sc_IndexedSeqView$Map($thiz, f));
}
function $f_sc_IndexedSeqOps__head__O($thiz) {
  if ((!$thiz.g())) {
    return $thiz.s(0);
  } else {
    throw new $c_ju_NoSuchElementException(("head of empty " + ($is_sc_IndexedSeq($thiz) ? $thiz.bX() : $thiz.t())));
  }
}
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.bX() + "("), ", ", ")");
}
function $is_sc_Iterable(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.e)));
}
function $isArrayOf_sc_Iterable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.e)));
}
/** @constructor */
function $c_sc_Iterator$$anon$10(f$10, outer) {
  this.lv = null;
  this.gK = null;
  this.fP = 0;
  this.jG = null;
  this.lv = f$10;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.jG = outer;
  this.gK = $m_sc_Iterator$().C;
  this.fP = (-1);
}
$p = $c_sc_Iterator$$anon$10.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$10;
/** @constructor */
function $h_sc_Iterator$$anon$10() {
}
$h_sc_Iterator$$anon$10.prototype = $p;
$p.pP = (function() {
  this.gK = $m_sc_Iterator$().C;
  this.gK = this.lv.l(this.jG.f()).d();
  this.fP = (-1);
});
$p.n = (function() {
  if ((this.fP === (-1))) {
    while ((!this.gK.n())) {
      if ((!this.jG.n())) {
        this.fP = 0;
        this.gK = $m_sc_Iterator$().C;
        return false;
      }
      this.pP();
    }
    this.fP = 1;
    return true;
  } else {
    return (this.fP === 1);
  }
});
$p.f = (function() {
  if (this.n()) {
    this.fP = (-1);
  }
  return this.gK.f();
});
var $d_sc_Iterator$$anon$10 = new $TypeData().i($c_sc_Iterator$$anon$10, "scala.collection.Iterator$$anon$10", ({
  ed: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$11(p$6, outer) {
  this.lw = null;
  this.jH = null;
  this.hm = false;
  this.iz = null;
  this.lw = p$6;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.hm = false;
  this.iz = outer;
}
$p = $c_sc_Iterator$$anon$11.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$11;
/** @constructor */
function $h_sc_Iterator$$anon$11() {
}
$h_sc_Iterator$$anon$11.prototype = $p;
$p.n = (function() {
  if (this.hm) {
    return true;
  } else if (this.iz.n()) {
    this.jH = this.iz.f();
    if ((!(!this.lw.l(this.jH)))) {
      this.hm = true;
    } else {
      this.iz = $m_sc_Iterator$().C;
    }
    return this.hm;
  } else {
    return false;
  }
});
$p.f = (function() {
  if (this.n()) {
    this.hm = false;
    return this.jH;
  } else {
    return $m_sc_Iterator$().C.f();
  }
});
var $d_sc_Iterator$$anon$11 = new $TypeData().i($c_sc_Iterator$$anon$11, "scala.collection.Iterator$$anon$11", ({
  ee: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$19() {
}
$p = $c_sc_Iterator$$anon$19.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$19;
/** @constructor */
function $h_sc_Iterator$$anon$19() {
}
$h_sc_Iterator$$anon$19.prototype = $p;
$p.n = (function() {
  return false;
});
$p.pM = (function() {
  throw new $c_ju_NoSuchElementException("next on empty iterator");
});
$p.q = (function() {
  return 0;
});
$p.f = (function() {
  this.pM();
});
$p.h3 = (function(from, until) {
  return this;
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  ef: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$20(a$2) {
  this.lx = null;
  this.hn = false;
  this.lx = a$2;
  this.hn = false;
}
$p = $c_sc_Iterator$$anon$20.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$20;
/** @constructor */
function $h_sc_Iterator$$anon$20() {
}
$h_sc_Iterator$$anon$20.prototype = $p;
$p.n = (function() {
  return (!this.hn);
});
$p.f = (function() {
  if (this.hn) {
    return $m_sc_Iterator$().C.f();
  } else {
    this.hn = true;
    return this.lx;
  }
});
$p.h3 = (function(from, until) {
  return (((this.hn || (from > 0)) || (until === 0)) ? $m_sc_Iterator$().C : this);
});
var $d_sc_Iterator$$anon$20 = new $TypeData().i($c_sc_Iterator$$anon$20, "scala.collection.Iterator$$anon$20", ({
  eg: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$26(start$3, f$6) {
  this.ly = null;
  this.jI = false;
  this.iA = null;
  this.ly = f$6;
  this.jI = true;
  this.iA = start$3;
}
$p = $c_sc_Iterator$$anon$26.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$26;
/** @constructor */
function $h_sc_Iterator$$anon$26() {
}
$h_sc_Iterator$$anon$26.prototype = $p;
$p.n = (function() {
  return true;
});
$p.f = (function() {
  if (this.jI) {
    this.jI = false;
  } else {
    this.iA = this.ly.l(this.iA);
  }
  return this.iA;
});
var $d_sc_Iterator$$anon$26 = new $TypeData().i($c_sc_Iterator$$anon$26, "scala.collection.Iterator$$anon$26", ({
  ei: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$6(p$5, isFlipped$2, outer) {
  this.lA = null;
  this.lz = false;
  this.iB = null;
  this.iC = false;
  this.ho = null;
  this.lA = p$5;
  this.lz = isFlipped$2;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.ho = outer;
  this.iC = false;
}
$p = $c_sc_Iterator$$anon$6.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$6;
/** @constructor */
function $h_sc_Iterator$$anon$6() {
}
$h_sc_Iterator$$anon$6.prototype = $p;
$p.n = (function() {
  if (this.iC) {
    return true;
  } else {
    if ((!this.ho.n())) {
      return false;
    }
    this.iB = this.ho.f();
    while (((!(!this.lA.l(this.iB))) === this.lz)) {
      if ((!this.ho.n())) {
        return false;
      }
      this.iB = this.ho.f();
    }
    this.iC = true;
    return true;
  }
});
$p.f = (function() {
  if (this.n()) {
    this.iC = false;
    return this.iB;
  } else {
    return $m_sc_Iterator$().C.f();
  }
});
var $d_sc_Iterator$$anon$6 = new $TypeData().i($c_sc_Iterator$$anon$6, "scala.collection.Iterator$$anon$6", ({
  ej: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$9(f$9, outer) {
  this.lB = null;
  this.iD = null;
  this.lB = f$9;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.iD = outer;
}
$p = $c_sc_Iterator$$anon$9.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$9;
/** @constructor */
function $h_sc_Iterator$$anon$9() {
}
$h_sc_Iterator$$anon$9.prototype = $p;
$p.q = (function() {
  return this.iD.q();
});
$p.n = (function() {
  return this.iD.n();
});
$p.f = (function() {
  return this.lB.l(this.iD.f());
});
var $d_sc_Iterator$$anon$9 = new $TypeData().i($c_sc_Iterator$$anon$9, "scala.collection.Iterator$$anon$9", ({
  ek: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $p_sc_Iterator$ConcatIterator__merge$1__V($thiz) {
  while (true) {
    if (($thiz.cH instanceof $c_sc_Iterator$ConcatIterator)) {
      var c = $thiz.cH;
      $thiz.cH = c.cH;
      $thiz.eY = c.eY;
      if ((c.di !== null)) {
        if (($thiz.dh === null)) {
          $thiz.dh = c.dh;
        }
        var x$proxy10 = c.dh;
        if ((x$proxy10 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        x$proxy10.hp = $thiz.di;
        $thiz.di = c.di;
      }
    } else {
      return (void 0);
    }
  }
}
function $p_sc_Iterator$ConcatIterator__advance$1__Z($thiz) {
  while (true) {
    if (($thiz.di === null)) {
      $thiz.cH = null;
      $thiz.dh = null;
      return false;
    } else {
      $thiz.cH = $thiz.di.ps();
      if (($thiz.dh === $thiz.di)) {
        var x$proxy12 = $thiz.dh;
        if ((x$proxy12 === null)) {
          $m_sr_Scala3RunTime$().A();
        }
        $thiz.dh = x$proxy12.hp;
      }
      $thiz.di = $thiz.di.hp;
      $p_sc_Iterator$ConcatIterator__merge$1__V($thiz);
      if ($thiz.eY) {
        return true;
      } else {
        if ((!(($thiz.cH !== null) && $thiz.cH.n()))) {
          continue;
        }
        $thiz.eY = true;
        return true;
      }
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIterator(from) {
  this.cH = null;
  this.di = null;
  this.dh = null;
  this.eY = false;
  this.cH = from;
  this.di = null;
  this.dh = null;
  this.eY = false;
}
$p = $c_sc_Iterator$ConcatIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$ConcatIterator;
/** @constructor */
function $h_sc_Iterator$ConcatIterator() {
}
$h_sc_Iterator$ConcatIterator.prototype = $p;
$p.n = (function() {
  if (this.eY) {
    return true;
  } else if ((this.cH !== null)) {
    if (this.cH.n()) {
      this.eY = true;
      return true;
    } else {
      return $p_sc_Iterator$ConcatIterator__advance$1__Z(this);
    }
  } else {
    return false;
  }
});
$p.f = (function() {
  if (this.n()) {
    this.eY = false;
    var x$proxy13 = this.cH;
    if ((x$proxy13 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    return x$proxy13.f();
  } else {
    return $m_sc_Iterator$().C.f();
  }
});
$p.eK = (function(that) {
  var c = new $c_sc_Iterator$ConcatIteratorCell(that, null);
  if ((this.di === null)) {
    this.di = c;
    this.dh = c;
  } else {
    var x$proxy14 = this.dh;
    if ((x$proxy14 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    x$proxy14.hp = c;
    this.dh = c;
  }
  if ((this.cH === null)) {
    this.cH = $m_sc_Iterator$().C;
  }
  return this;
});
function $isArrayOf_sc_Iterator$ConcatIterator(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bD)));
}
var $d_sc_Iterator$ConcatIterator = new $TypeData().i($c_sc_Iterator$ConcatIterator, "scala.collection.Iterator$ConcatIterator", ({
  bD: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $p_sc_Iterator$SliceIterator__skip__V($thiz) {
  while (($thiz.ek > 0)) {
    if ($thiz.eZ.n()) {
      $thiz.eZ.f();
      $thiz.ek = (($thiz.ek - 1) | 0);
    } else {
      $thiz.ek = 0;
    }
  }
}
function $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I($thiz, lo$1) {
  if (($thiz.cY < 0)) {
    return (-1);
  } else {
    var that = (($thiz.cY - lo$1) | 0);
    return ((that < 0) ? 0 : that);
  }
}
/** @constructor */
function $c_sc_Iterator$SliceIterator(underlying, start, limit) {
  this.eZ = null;
  this.cY = 0;
  this.ek = 0;
  this.eZ = underlying;
  this.cY = limit;
  this.ek = start;
}
$p = $c_sc_Iterator$SliceIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$SliceIterator;
/** @constructor */
function $h_sc_Iterator$SliceIterator() {
}
$h_sc_Iterator$SliceIterator.prototype = $p;
$p.q = (function() {
  var size = this.eZ.q();
  if ((size < 0)) {
    return (-1);
  } else {
    var that = ((size - this.ek) | 0);
    var dropSize = ((that < 0) ? 0 : that);
    if ((this.cY < 0)) {
      return dropSize;
    } else {
      var x = this.cY;
      return ((x < dropSize) ? x : dropSize);
    }
  }
});
$p.n = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  return ((this.cY !== 0) && this.eZ.n());
});
$p.f = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  if ((this.cY > 0)) {
    this.cY = ((this.cY - 1) | 0);
    return this.eZ.f();
  } else {
    return ((this.cY < 0) ? this.eZ.f() : $m_sc_Iterator$().C.f());
  }
});
$p.h3 = (function(from, until) {
  var lo = ((from > 0) ? from : 0);
  if ((until < 0)) {
    var rest = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
  } else if ((until <= lo)) {
    var rest = 0;
  } else if ((this.cY < 0)) {
    var rest = ((until - lo) | 0);
  } else {
    var x = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
    var that = ((until - lo) | 0);
    var rest = ((x < that) ? x : that);
  }
  var sum = ((this.ek + lo) | 0);
  if ((rest === 0)) {
    return $m_sc_Iterator$().C;
  } else if ((sum < 0)) {
    this.ek = 2147483647;
    this.cY = 0;
    return $f_sc_Iterator__concat__F0__sc_Iterator(this, new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => new $c_sc_Iterator$SliceIterator(this.eZ, ((sum - 2147483647) | 0), rest))));
  } else {
    this.ek = sum;
    this.cY = rest;
    return this;
  }
});
var $d_sc_Iterator$SliceIterator = new $TypeData().i($c_sc_Iterator$SliceIterator, "scala.collection.Iterator$SliceIterator", ({
  em: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $f_sc_LinearSeqOps__length__I($thiz) {
  var these = $thiz;
  var len = 0;
  while ((!these.g())) {
    len = ((1 + len) | 0);
    these = these.aG();
  }
  return len;
}
function $f_sc_LinearSeqOps__lengthCompare__I__I($thiz, len) {
  return ((len < 0) ? 1 : $p_sc_LinearSeqOps__loop$1__I__I__sc_LinearSeq__I($thiz, len, 0, $thiz));
}
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.kr(n);
  if (skipped.g()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.w();
}
function $f_sc_LinearSeqOps__foreach__F1__V($thiz, f) {
  var these = $thiz;
  while ((!these.g())) {
    f.l(these.w());
    these = these.aG();
  }
}
function $f_sc_LinearSeqOps__foldLeft__O__F2__O($thiz, z, op) {
  var acc = z;
  var these = $thiz;
  while ((!these.g())) {
    acc = op.ah(acc, these.w());
    these = these.aG();
  }
  return acc;
}
function $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  return ($is_sc_LinearSeq(that) ? $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, $thiz, that) : $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that));
}
function $p_sc_LinearSeqOps__loop$1__I__I__sc_LinearSeq__I($thiz, len$1, i, xs) {
  var xs$tailLocal1 = xs;
  var i$tailLocal1 = i;
  while (true) {
    if ((i$tailLocal1 === len$1)) {
      return ((!xs$tailLocal1.g()) | 0);
    } else {
      if ((!xs$tailLocal1.g())) {
        var i$tailLocal1$tmp1 = ((1 + i$tailLocal1) | 0);
        var xs$tailLocal1$tmp1 = xs$tailLocal1.aG();
        i$tailLocal1 = i$tailLocal1$tmp1;
        xs$tailLocal1 = xs$tailLocal1$tmp1;
        continue;
      }
      return (-1);
    }
  }
}
function $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, a, b) {
  var b$tailLocal1 = b;
  var a$tailLocal1 = a;
  while (true) {
    if ((a$tailLocal1 === b$tailLocal1)) {
      return true;
    } else {
      if ((((!a$tailLocal1.g()) && (!b$tailLocal1.g())) && $m_sr_BoxesRunTime$().o(a$tailLocal1.w(), b$tailLocal1.w()))) {
        var a$tailLocal1$tmp1 = a$tailLocal1.aG();
        var b$tailLocal1$tmp1 = b$tailLocal1.aG();
        a$tailLocal1 = a$tailLocal1$tmp1;
        b$tailLocal1 = b$tailLocal1$tmp1;
        continue;
      }
      return (a$tailLocal1.g() && b$tailLocal1.g());
    }
  }
}
/** @constructor */
function $c_sc_MapOps$$anon$3(outer) {
  this.jJ = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.jJ = outer.d();
}
$p = $c_sc_MapOps$$anon$3.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_MapOps$$anon$3;
/** @constructor */
function $h_sc_MapOps$$anon$3() {
}
$h_sc_MapOps$$anon$3.prototype = $p;
$p.n = (function() {
  return this.jJ.n();
});
$p.f = (function() {
  return this.jJ.f().D();
});
var $d_sc_MapOps$$anon$3 = new $TypeData().i($c_sc_MapOps$$anon$3, "scala.collection.MapOps$$anon$3", ({
  eo: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sc_StrictOptimizedLinearSeqOps$$anon$1(outer) {
  this.hs = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.hs = outer;
}
$p = $c_sc_StrictOptimizedLinearSeqOps$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_StrictOptimizedLinearSeqOps$$anon$1;
/** @constructor */
function $h_sc_StrictOptimizedLinearSeqOps$$anon$1() {
}
$h_sc_StrictOptimizedLinearSeqOps$$anon$1.prototype = $p;
$p.n = (function() {
  return (!this.hs.g());
});
$p.f = (function() {
  var r = this.hs.w();
  this.hs = this.hs.aG();
  return r;
});
var $d_sc_StrictOptimizedLinearSeqOps$$anon$1 = new $TypeData().i($c_sc_StrictOptimizedLinearSeqOps$$anon$1, "scala.collection.StrictOptimizedLinearSeqOps$$anon$1", ({
  ev: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $ct_sci_ChampBaseIterator__($thiz) {
  $thiz.c6 = 0;
  $thiz.gN = 0;
  $thiz.cr = (-1);
  return $thiz;
}
function $p_sci_ChampBaseIterator__initNodes__V($thiz) {
  if (($thiz.e2 === null)) {
    $thiz.e2 = new $ac_I(($m_sci_Node$().hy << 1));
    $thiz.gO = new ($d_sci_Node.r().C)($m_sci_Node$().hy);
  }
}
function $ct_sci_ChampBaseIterator__sci_Node__($thiz, rootNode) {
  $ct_sci_ChampBaseIterator__($thiz);
  if (rootNode.kC()) {
    $p_sci_ChampBaseIterator__pushNode__sci_Node__V($thiz, rootNode);
  }
  if (rootNode.jg()) {
    $p_sci_ChampBaseIterator__setupPayloadNode__sci_Node__V($thiz, rootNode);
  }
  return $thiz;
}
function $p_sci_ChampBaseIterator__setupPayloadNode__sci_Node__V($thiz, node) {
  $thiz.em = node;
  $thiz.c6 = 0;
  $thiz.gN = node.kN();
}
function $p_sci_ChampBaseIterator__pushNode__sci_Node__V($thiz, node) {
  $p_sci_ChampBaseIterator__initNodes__V($thiz);
  $thiz.cr = ((1 + $thiz.cr) | 0);
  var cursorIndex = ($thiz.cr << 1);
  var lengthIndex = ((1 + ($thiz.cr << 1)) | 0);
  $thiz.gO.a[$thiz.cr] = node;
  $thiz.e2.a[cursorIndex] = 0;
  $thiz.e2.a[lengthIndex] = node.kM();
}
function $p_sci_ChampBaseIterator__popNode__V($thiz) {
  $thiz.cr = (($thiz.cr - 1) | 0);
}
function $p_sci_ChampBaseIterator__searchNextValueNode__Z($thiz) {
  while (($thiz.cr >= 0)) {
    var cursorIndex = ($thiz.cr << 1);
    var lengthIndex = ((1 + ($thiz.cr << 1)) | 0);
    var nodeCursor = $thiz.e2.a[cursorIndex];
    if ((nodeCursor < $thiz.e2.a[lengthIndex])) {
      var \u03b41$ = $thiz.e2;
      \u03b41$.a[cursorIndex] = ((1 + \u03b41$.a[cursorIndex]) | 0);
      var nextNode = $thiz.gO.a[$thiz.cr].ky(nodeCursor);
      if (nextNode.kC()) {
        $p_sci_ChampBaseIterator__pushNode__sci_Node__V($thiz, nextNode);
      }
      if (nextNode.jg()) {
        $p_sci_ChampBaseIterator__setupPayloadNode__sci_Node__V($thiz, nextNode);
        return true;
      }
    } else {
      $p_sci_ChampBaseIterator__popNode__V($thiz);
    }
  }
  return false;
}
/** @constructor */
function $c_sci_ChampBaseIterator() {
  this.c6 = 0;
  this.gN = 0;
  this.em = null;
  this.cr = 0;
  this.e2 = null;
  this.gO = null;
}
$p = $c_sci_ChampBaseIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_ChampBaseIterator;
/** @constructor */
function $h_sci_ChampBaseIterator() {
}
$h_sci_ChampBaseIterator.prototype = $p;
$p.n = (function() {
  return ((this.c6 < this.gN) || $p_sci_ChampBaseIterator__searchNextValueNode__Z(this));
});
function $ct_sci_ChampBaseReverseIterator__($thiz) {
  $thiz.f2 = (-1);
  $thiz.cZ = (-1);
  $thiz.ht = new $ac_I(((1 + $m_sci_Node$().hy) | 0));
  $thiz.hu = new ($d_sci_Node.r().C)(((1 + $m_sci_Node$().hy) | 0));
  return $thiz;
}
function $ct_sci_ChampBaseReverseIterator__sci_Node__($thiz, rootNode) {
  $ct_sci_ChampBaseReverseIterator__($thiz);
  $p_sci_ChampBaseReverseIterator__pushNode__sci_Node__V($thiz, rootNode);
  $p_sci_ChampBaseReverseIterator__searchNextValueNode__Z($thiz);
  return $thiz;
}
function $p_sci_ChampBaseReverseIterator__setupPayloadNode__sci_Node__V($thiz, node) {
  $thiz.iI = node;
  $thiz.f2 = ((node.kN() - 1) | 0);
}
function $p_sci_ChampBaseReverseIterator__pushNode__sci_Node__V($thiz, node) {
  $thiz.cZ = ((1 + $thiz.cZ) | 0);
  $thiz.hu.a[$thiz.cZ] = node;
  $thiz.ht.a[$thiz.cZ] = ((node.kM() - 1) | 0);
}
function $p_sci_ChampBaseReverseIterator__popNode__V($thiz) {
  $thiz.cZ = (($thiz.cZ - 1) | 0);
}
function $p_sci_ChampBaseReverseIterator__searchNextValueNode__Z($thiz) {
  while (($thiz.cZ >= 0)) {
    var nodeCursor = $thiz.ht.a[$thiz.cZ];
    $thiz.ht.a[$thiz.cZ] = ((nodeCursor - 1) | 0);
    if ((nodeCursor >= 0)) {
      $p_sci_ChampBaseReverseIterator__pushNode__sci_Node__V($thiz, $thiz.hu.a[$thiz.cZ].ky(nodeCursor));
    } else {
      var currNode = $thiz.hu.a[$thiz.cZ];
      $p_sci_ChampBaseReverseIterator__popNode__V($thiz);
      if (currNode.jg()) {
        $p_sci_ChampBaseReverseIterator__setupPayloadNode__sci_Node__V($thiz, currNode);
        return true;
      }
    }
  }
  return false;
}
/** @constructor */
function $c_sci_ChampBaseReverseIterator() {
  this.f2 = 0;
  this.iI = null;
  this.cZ = 0;
  this.ht = null;
  this.hu = null;
}
$p = $c_sci_ChampBaseReverseIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_ChampBaseReverseIterator;
/** @constructor */
function $h_sci_ChampBaseReverseIterator() {
}
$h_sci_ChampBaseReverseIterator.prototype = $p;
$p.n = (function() {
  return ((this.f2 >= 0) || $p_sci_ChampBaseReverseIterator__searchNextValueNode__Z(this));
});
function $p_sci_HashMapBuilder__isAliased__Z($thiz) {
  return ($thiz.gP !== null);
}
function $p_sci_HashMapBuilder__insertElement__AI__I__I__AI($thiz, as, ix, elem) {
  if ((ix < 0)) {
    throw $ct_jl_ArrayIndexOutOfBoundsException__(new $c_jl_ArrayIndexOutOfBoundsException());
  }
  if ((ix > as.a.length)) {
    throw $ct_jl_ArrayIndexOutOfBoundsException__(new $c_jl_ArrayIndexOutOfBoundsException());
  }
  var result = new $ac_I(((1 + as.a.length) | 0));
  as.r(0, result, 0, ix);
  result.a[ix] = elem;
  var destPos = ((1 + ix) | 0);
  var length = ((as.a.length - ix) | 0);
  as.r(ix, result, destPos, length);
  return result;
}
function $p_sci_HashMapBuilder__insertValue__sci_BitmapIndexedMapNode__I__O__I__I__O__V($thiz, bm, bitpos, key, originalHash, keyHash, value) {
  var dataIx = bm.gm(bitpos);
  var idx = (dataIx << 1);
  var src = bm.ao;
  var dst = new $ac_O(((2 + src.a.length) | 0));
  src.r(0, dst, 0, idx);
  dst.a[idx] = key;
  dst.a[((1 + idx) | 0)] = value;
  var destPos = ((2 + idx) | 0);
  var length = ((src.a.length - idx) | 0);
  src.r(idx, dst, destPos, length);
  var dstHashes = $p_sci_HashMapBuilder__insertElement__AI__I__I__AI($thiz, bm.bG, dataIx, originalHash);
  bm.K = (bm.K | bitpos);
  bm.ao = dst;
  bm.bG = dstHashes;
  bm.b7 = ((1 + bm.b7) | 0);
  bm.bS = ((bm.bS + keyHash) | 0);
}
function $p_sci_HashMapBuilder__ensureUnaliased__V($thiz) {
  if ($p_sci_HashMapBuilder__isAliased__Z($thiz)) {
    $p_sci_HashMapBuilder__copyElems__V($thiz);
  }
  $thiz.gP = null;
}
function $p_sci_HashMapBuilder__copyElems__V($thiz) {
  $thiz.e3 = $thiz.e3.mv();
}
/** @constructor */
function $c_sci_HashMapBuilder() {
  this.gP = null;
  this.e3 = null;
  this.e3 = new $c_sci_BitmapIndexedMapNode(0, 0, $m_s_Array$EmptyArrays$().ln, $m_s_Array$EmptyArrays$().jA, 0, 0);
}
$p = $c_sci_HashMapBuilder.prototype = new $h_O();
$p.constructor = $c_sci_HashMapBuilder;
/** @constructor */
function $h_sci_HashMapBuilder() {
}
$h_sci_HashMapBuilder.prototype = $p;
$p.bj = (function(size) {
});
$p.h5 = (function(mapNode, key, value, originalHash, keyHash, shift) {
  if ((mapNode instanceof $c_sci_BitmapIndexedMapNode)) {
    var mask = $m_sci_Node$().dR(keyHash, shift);
    var bitpos = $m_sci_Node$().dy(mask);
    if (((mapNode.K & bitpos) !== 0)) {
      var index = $m_sci_Node$().cS(mapNode.K, mask, bitpos);
      var key0 = mapNode.cz(index);
      var key0UnimprovedHash = mapNode.eN(index);
      if (((key0UnimprovedHash === originalHash) && $m_sr_BoxesRunTime$().o(key0, key))) {
        mapNode.ao.a[((1 + (index << 1)) | 0)] = value;
        return (void 0);
      } else {
        var value0 = mapNode.cm(index);
        var key0Hash = $m_sc_Hashing$().cA(key0UnimprovedHash);
        var subNodeNew = mapNode.kK(key0, value0, key0UnimprovedHash, key0Hash, key, value, originalHash, keyHash, ((5 + shift) | 0));
        mapNode.pJ(bitpos, key0Hash, subNodeNew);
        return (void 0);
      }
    } else if (((mapNode.V & bitpos) !== 0)) {
      var index$2 = $m_sci_Node$().cS(mapNode.V, mask, bitpos);
      var subNode = mapNode.cR(index$2);
      var beforeSize = subNode.an();
      var beforeHash = subNode.ea();
      this.h5(subNode, key, value, originalHash, keyHash, ((5 + shift) | 0));
      mapNode.b7 = ((mapNode.b7 + ((subNode.an() - beforeSize) | 0)) | 0);
      mapNode.bS = ((mapNode.bS + ((subNode.ea() - beforeHash) | 0)) | 0);
      return (void 0);
    } else {
      $p_sci_HashMapBuilder__insertValue__sci_BitmapIndexedMapNode__I__O__I__I__O__V(this, mapNode, bitpos, key, originalHash, keyHash, value);
      return (void 0);
    }
  }
  if ((mapNode instanceof $c_sci_HashCollisionMapNode)) {
    var index$3 = mapNode.h0(key);
    if ((index$3 < 0)) {
      mapNode.av = mapNode.av.ca($ct_T2__O__O__(new $c_T2(), key, value));
      return (void 0);
    } else {
      mapNode.av = mapNode.av.fy(index$3, $ct_T2__O__O__(new $c_T2(), key, value));
      return (void 0);
    }
  }
  throw new $c_s_MatchError(mapNode);
});
$p.kQ = (function() {
  if ((this.e3.b7 === 0)) {
    return $m_sci_HashMap$().jO;
  } else if ((this.gP !== null)) {
    return this.gP;
  } else {
    this.gP = new $c_sci_HashMap(this.e3);
    return this.gP;
  }
});
$p.mm = (function(elem) {
  $p_sci_HashMapBuilder__ensureUnaliased__V(this);
  var h = $m_sr_Statics$().u(elem.J());
  var im = $m_sc_Hashing$().cA(h);
  this.h5(this.e3, elem.J(), elem.D(), h, im, 0);
  return this;
});
$p.gj = (function(key, value) {
  $p_sci_HashMapBuilder__ensureUnaliased__V(this);
  var originalHash = $m_sr_Statics$().u(key);
  this.h5(this.e3, key, value, originalHash, $m_sc_Hashing$().cA(originalHash), 0);
  return this;
});
$p.kj = (function(xs) {
  $p_sci_HashMapBuilder__ensureUnaliased__V(this);
  if ((xs instanceof $c_sci_HashMap)) {
    new $c_sci_HashMapBuilder$$anon$1(xs, this);
  } else if ((xs instanceof $c_scm_HashMap)) {
    var iter = xs.n3();
    while (iter.n()) {
      var next = iter.f();
      var improvedHash = next.e6;
      var originalHash = (improvedHash ^ ((improvedHash >>> 16) | 0));
      var hash = $m_sc_Hashing$().cA(originalHash);
      this.h5(this.e3, next.fd, next.dp, originalHash, hash, 0);
    }
  } else if (false) {
    var iter$2 = xs.p1();
    while (iter$2.n()) {
      var next$2 = iter$2.f();
      var originalHash$2 = xs.qO(next$2.pr());
      var hash$2 = $m_sc_Hashing$().cA(originalHash$2);
      this.h5(this.e3, next$2.pA(), next$2.qD(), originalHash$2, hash$2, 0);
    }
  } else if ($is_sci_Map(xs)) {
    xs.dz(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((key$2, value$2) => this.gj(key$2, value$2))));
  } else {
    var it = xs.d();
    while (it.n()) {
      this.mm(it.f());
    }
  }
  return this;
});
$p.aS = (function() {
  return this.kQ();
});
$p.aa = (function(elem) {
  return this.mm(elem);
});
$p.bq = (function(elems) {
  return this.kj(elems);
});
var $d_sci_HashMapBuilder = new $TypeData().i($c_sci_HashMapBuilder, "scala.collection.immutable.HashMapBuilder", ({
  eI: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1
}));
/** @constructor */
function $c_sci_IndexedSeq$() {
  this.fQ = null;
  $ct_sc_SeqFactory$Delegate__sc_SeqFactory__(this, $m_sci_Vector$());
}
$p = $c_sci_IndexedSeq$.prototype = new $h_sc_SeqFactory$Delegate();
$p.constructor = $c_sci_IndexedSeq$;
/** @constructor */
function $h_sci_IndexedSeq$() {
}
$h_sci_IndexedSeq$.prototype = $p;
$p.mV = (function(it) {
  return ($is_sci_IndexedSeq(it) ? it : $c_sc_SeqFactory$Delegate.prototype.jc.call(this, it));
});
$p.jc = (function(it) {
  return this.mV(it);
});
$p.aM = (function(source) {
  return this.mV(source);
});
var $d_sci_IndexedSeq$ = new $TypeData().i($c_sci_IndexedSeq$, "scala.collection.immutable.IndexedSeq$", ({
  eK: 1,
  aT: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_sci_IndexedSeq$;
function $m_sci_IndexedSeq$() {
  if ((!$n_sci_IndexedSeq$)) {
    $n_sci_IndexedSeq$ = new $c_sci_IndexedSeq$();
  }
  return $n_sci_IndexedSeq$;
}
/** @constructor */
function $c_sci_LazyList$LazyBuilder() {
  this.gQ = null;
  this.lO = null;
  this.oG();
}
$p = $c_sci_LazyList$LazyBuilder.prototype = new $h_O();
$p.constructor = $c_sci_LazyList$LazyBuilder;
/** @constructor */
function $h_sci_LazyList$LazyBuilder() {
}
$h_sci_LazyList$LazyBuilder.prototype = $p;
$p.bj = (function(size) {
});
$p.oG = (function() {
  var deferred = new $c_sci_LazyList$LazyBuilder$DeferredState();
  this.lO = ($m_sci_LazyList$(), $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => deferred.kt()))));
  this.gQ = deferred;
});
$p.qb = (function() {
  this.gQ.kE(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => $m_sci_LazyList$().ad)));
  return this.lO;
});
$p.om = (function(elem) {
  var deferred = new $c_sci_LazyList$LazyBuilder$DeferredState();
  this.gQ.kE(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    $m_sci_LazyList$();
    return $ct_sci_LazyList__O__sci_LazyList__(new $c_sci_LazyList(), elem, ($m_sci_LazyList$(), $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => deferred.kt())))));
  })));
  this.gQ = deferred;
  return this;
});
$p.ob = (function(xs) {
  if ((xs.q() !== 0)) {
    var deferred = new $c_sci_LazyList$LazyBuilder$DeferredState();
    this.gQ.kE(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => $m_sci_LazyList$().nc(xs.d(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => deferred.kt()))))));
    this.gQ = deferred;
  }
  return this;
});
$p.aS = (function() {
  return this.qb();
});
$p.aa = (function(elem) {
  return this.om(elem);
});
$p.bq = (function(elems) {
  return this.ob(elems);
});
var $d_sci_LazyList$LazyBuilder = new $TypeData().i($c_sci_LazyList$LazyBuilder, "scala.collection.immutable.LazyList$LazyBuilder", ({
  eP: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1
}));
/** @constructor */
function $c_sci_LazyList$LazyIterator(lazyList) {
  this.gR = null;
  this.gR = lazyList;
}
$p = $c_sci_LazyList$LazyIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_LazyList$LazyIterator;
/** @constructor */
function $h_sci_LazyList$LazyIterator() {
}
$h_sci_LazyList$LazyIterator.prototype = $p;
$p.n = (function() {
  return (!($p_sci_LazyList__evaluated__sci_LazyList(this.gR) === $m_sci_LazyList$().ad));
});
$p.f = (function() {
  if (($p_sci_LazyList__evaluated__sci_LazyList(this.gR) === $m_sci_LazyList$().ad)) {
    return $m_sc_Iterator$().C.f();
  } else {
    var res = this.gR.w();
    this.gR = this.gR.bt();
    return res;
  }
});
var $d_sci_LazyList$LazyIterator = new $TypeData().i($c_sci_LazyList$LazyIterator, "scala.collection.immutable.LazyList$LazyIterator", ({
  eR: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_List$() {
  $n_sci_List$ = this;
  var _1 = $m_sci_Nil$();
  $m_sci_Nil$();
}
$p = $c_sci_List$.prototype = new $h_O();
$p.constructor = $c_sci_List$;
/** @constructor */
function $h_sci_List$() {
}
$h_sci_List$.prototype = $p;
$p.X = (function() {
  return new $c_scm_ListBuffer();
});
$p.aM = (function(source) {
  return $m_sci_Nil$().jk(source);
});
$p.cc = (function() {
  return $m_sci_Nil$();
});
var $d_sci_List$ = new $TypeData().i($c_sci_List$, "scala.collection.immutable.List$", ({
  eU: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_sci_List$;
function $m_sci_List$() {
  if ((!$n_sci_List$)) {
    $n_sci_List$ = new $c_sci_List$();
  }
  return $n_sci_List$;
}
function $ct_sci_Map$Map2$Map2Iterator__sci_Map$Map2__($thiz, outer) {
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $thiz.fU = outer;
  $thiz.eo = 0;
  return $thiz;
}
/** @constructor */
function $c_sci_Map$Map2$Map2Iterator() {
  this.eo = 0;
  this.fU = null;
}
$p = $c_sci_Map$Map2$Map2Iterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_Map$Map2$Map2Iterator;
/** @constructor */
function $h_sci_Map$Map2$Map2Iterator() {
}
$h_sci_Map$Map2$Map2Iterator.prototype = $p;
$p.n = (function() {
  return (this.eo < 2);
});
$p.f = (function() {
  matchResult5: {
    var result;
    var x23 = this.eo;
    if ((x23 === 0)) {
      var result = this.cU(this.fU.c8, this.fU.d0);
      break matchResult5;
    }
    if ((x23 === 1)) {
      var result = this.cU(this.fU.c9, this.fU.d1);
      break matchResult5;
    }
    var result = $m_sc_Iterator$().C.f();
  }
  this.eo = ((1 + this.eo) | 0);
  return result;
});
$p.eL = (function(n) {
  this.eo = ((this.eo + n) | 0);
  return this;
});
function $ct_sci_Map$Map3$Map3Iterator__sci_Map$Map3__($thiz, outer) {
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $thiz.ep = outer;
  $thiz.eq = 0;
  return $thiz;
}
/** @constructor */
function $c_sci_Map$Map3$Map3Iterator() {
  this.eq = 0;
  this.ep = null;
}
$p = $c_sci_Map$Map3$Map3Iterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_Map$Map3$Map3Iterator;
/** @constructor */
function $h_sci_Map$Map3$Map3Iterator() {
}
$h_sci_Map$Map3$Map3Iterator.prototype = $p;
$p.n = (function() {
  return (this.eq < 3);
});
$p.f = (function() {
  var result;
  switch (this.eq) {
    case 0: {
      var result = this.cU(this.ep.bH, this.ep.ct);
      break;
    }
    case 1: {
      var result = this.cU(this.ep.bI, this.ep.cu);
      break;
    }
    case 2: {
      var result = this.cU(this.ep.bJ, this.ep.cv);
      break;
    }
    default: {
      var result = $m_sc_Iterator$().C.f();
    }
  }
  this.eq = ((1 + this.eq) | 0);
  return result;
});
$p.eL = (function(n) {
  this.eq = ((this.eq + n) | 0);
  return this;
});
function $ct_sci_Map$Map4$Map4Iterator__sci_Map$Map4__($thiz, outer) {
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $thiz.dJ = outer;
  $thiz.er = 0;
  return $thiz;
}
/** @constructor */
function $c_sci_Map$Map4$Map4Iterator() {
  this.er = 0;
  this.dJ = null;
}
$p = $c_sci_Map$Map4$Map4Iterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_Map$Map4$Map4Iterator;
/** @constructor */
function $h_sci_Map$Map4$Map4Iterator() {
}
$h_sci_Map$Map4$Map4Iterator.prototype = $p;
$p.n = (function() {
  return (this.er < 4);
});
$p.f = (function() {
  var result;
  switch (this.er) {
    case 0: {
      var result = this.cU(this.dJ.be, this.dJ.bT);
      break;
    }
    case 1: {
      var result = this.cU(this.dJ.bf, this.dJ.bU);
      break;
    }
    case 2: {
      var result = this.cU(this.dJ.bg, this.dJ.bV);
      break;
    }
    case 3: {
      var result = this.cU(this.dJ.bh, this.dJ.bW);
      break;
    }
    default: {
      var result = $m_sc_Iterator$().C.f();
    }
  }
  this.er = ((1 + this.er) | 0);
  return result;
});
$p.eL = (function(n) {
  this.er = ((this.er + n) | 0);
  return this;
});
/** @constructor */
function $c_sci_MapBuilderImpl() {
  this.es = null;
  this.hw = false;
  this.fV = null;
  this.es = $m_sci_Map$EmptyMap$();
  this.hw = false;
}
$p = $c_sci_MapBuilderImpl.prototype = new $h_O();
$p.constructor = $c_sci_MapBuilderImpl;
/** @constructor */
function $h_sci_MapBuilderImpl() {
}
$h_sci_MapBuilderImpl.prototype = $p;
$p.bj = (function(size) {
});
$p.n8 = (function() {
  return (this.hw ? this.fV.kQ() : this.es);
});
$p.ok = (function(key, value) {
  if (this.hw) {
    this.fV.gj(key, value);
  } else if ((this.es.an() < 4)) {
    this.es = this.es.d8(key, value);
  } else if (this.es.gl(key)) {
    this.es = this.es.d8(key, value);
  } else {
    this.hw = true;
    if ((this.fV === null)) {
      this.fV = new $c_sci_HashMapBuilder();
    }
    this.es.oF(this.fV);
    this.fV.gj(key, value);
  }
  return this;
});
$p.mh = (function(xs) {
  return (this.hw ? (this.fV.kj(xs), this) : $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, xs));
});
$p.aS = (function() {
  return this.n8();
});
$p.aa = (function(elem) {
  return this.ok(elem.J(), elem.D());
});
$p.bq = (function(elems) {
  return this.mh(elems);
});
var $d_sci_MapBuilderImpl = new $TypeData().i($c_sci_MapBuilderImpl, "scala.collection.immutable.MapBuilderImpl", ({
  f5: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1
}));
/** @constructor */
function $c_sci_Queue$() {
}
$p = $c_sci_Queue$.prototype = new $h_O();
$p.constructor = $c_sci_Queue$;
/** @constructor */
function $h_sci_Queue$() {
}
$h_sci_Queue$.prototype = $p;
$p.X = (function() {
  return new $c_scm_Builder$$anon$1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$2) => $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), $m_sci_Nil$(), x$2))), new $c_scm_ListBuffer());
});
$p.ph = (function(source) {
  if ((source instanceof $c_sci_Queue)) {
    return source;
  } else {
    $m_sci_List$();
    var list = $m_sci_Nil$().jk(source);
    return (list.g() ? $m_sci_Queue$EmptyQueue$() : $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), $m_sci_Nil$(), list));
  }
});
$p.aM = (function(source) {
  return this.ph(source);
});
$p.cc = (function() {
  return $m_sci_Queue$EmptyQueue$();
});
var $d_sci_Queue$ = new $TypeData().i($c_sci_Queue$, "scala.collection.immutable.Queue$", ({
  fg: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_sci_Queue$;
function $m_sci_Queue$() {
  if ((!$n_sci_Queue$)) {
    $n_sci_Queue$ = new $c_sci_Queue$();
  }
  return $n_sci_Queue$;
}
/** @constructor */
function $c_sci_Vector$() {
  this.lT = 0;
  this.lU = null;
  $n_sci_Vector$ = this;
  try {
    $m_sc_StringOps$();
    var $x_1 = $m_jl_Integer$().kG($m_jl_System$SystemProperties$().kB("scala.collection.immutable.Vector.defaultApplyPreferredMaxLength", "250"), 10, 214748364);
  } catch (e) {
    if (false) {
      var $x_1 = 250;
    } else {
      var $x_1;
      throw e;
    }
  }
  this.lT = $x_1;
  this.lU = new $c_sci_NewVectorIterator($m_sci_Vector0$(), 0, 0);
}
$p = $c_sci_Vector$.prototype = new $h_O();
$p.constructor = $c_sci_Vector$;
/** @constructor */
function $h_sci_Vector$() {
}
$h_sci_Vector$.prototype = $p;
$p.dA = (function(it) {
  if ((it instanceof $c_sci_Vector)) {
    return it;
  } else {
    var knownSize = it.q();
    if ((knownSize === 0)) {
      return $m_sci_Vector0$();
    } else if (((((knownSize - 1) | 0) >>> 0) <= 31)) {
      matchResult3: {
        var $x_1;
        if ((it instanceof $c_sci_ArraySeq$ofRef)) {
          var x = it.bc().bB();
          if (((x !== null) && (x === $d_O.l()))) {
            var $x_1 = it.dj;
            break matchResult3;
          }
        }
        if ($is_sci_Iterable(it)) {
          var a1 = new $ac_O(knownSize);
          it.bb(a1, 0, 2147483647);
          var $x_1 = a1;
          break matchResult3;
        }
        var a1$2 = new $ac_O(knownSize);
        it.d().bb(a1$2, 0, 2147483647);
        var $x_1 = a1$2;
      }
      return new $c_sci_Vector1($x_1);
    } else {
      return new $c_sci_VectorBuilder().gi(it).eR();
    }
  }
});
$p.cc = (function() {
  return $m_sci_Vector0$();
});
$p.aM = (function(source) {
  return this.dA(source);
});
$p.X = (function() {
  return new $c_sci_VectorBuilder();
});
var $d_sci_Vector$ = new $TypeData().i($c_sci_Vector$, "scala.collection.immutable.Vector$", ({
  fp: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_sci_Vector$;
function $m_sci_Vector$() {
  if ((!$n_sci_Vector$)) {
    $n_sci_Vector$ = new $c_sci_Vector$();
  }
  return $n_sci_Vector$;
}
function $p_sci_VectorBuilder__leftAlignPrefix__V($thiz) {
  var a = null;
  var aParent = null;
  if (($thiz.T >= 6)) {
    a = $thiz.bm;
    var i = (($thiz.I >>> 25) | 0);
    if ((i > 0)) {
      var src = a;
      var dest = a;
      var length = ((64 - i) | 0);
      src.r(i, dest, 0, length);
    }
    var num = $thiz.I;
    var t = (((num >> 24) >>> 7) | 0);
    var newOffset = (((33554431 & ((num + t) | 0)) - t) | 0);
    $thiz.x = (($thiz.x - (($thiz.I - newOffset) | 0)) | 0);
    $thiz.I = newOffset;
    if (((($thiz.x >>> 25) | 0) === 0)) {
      $thiz.T = 5;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.T >= 5)) {
    if ((a === null)) {
      a = $thiz.aD;
    }
    var i$2 = (31 & (($thiz.I >>> 20) | 0));
    if (($thiz.T === 5)) {
      if ((i$2 > 0)) {
        var src$1 = a;
        var dest$1 = a;
        var length$1 = ((32 - i$2) | 0);
        src$1.r(i$2, dest$1, 0, length$1);
      }
      $thiz.aD = a;
      var num$1 = $thiz.I;
      var t$1 = (((num$1 >> 19) >>> 12) | 0);
      var newOffset$1 = (((1048575 & ((num$1 + t$1) | 0)) - t$1) | 0);
      $thiz.x = (($thiz.x - (($thiz.I - newOffset$1) | 0)) | 0);
      $thiz.I = newOffset$1;
      if (((($thiz.x >>> 20) | 0) === 0)) {
        $thiz.T = 4;
      }
    } else {
      if ((i$2 > 0)) {
        a = $m_ju_Arrays$().aL(a, i$2, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.T >= 4)) {
    if ((a === null)) {
      a = $thiz.a9;
    }
    var i$3 = (31 & (($thiz.I >>> 15) | 0));
    if (($thiz.T === 4)) {
      if ((i$3 > 0)) {
        var src$2 = a;
        var dest$2 = a;
        var length$2 = ((32 - i$3) | 0);
        src$2.r(i$3, dest$2, 0, length$2);
      }
      $thiz.a9 = a;
      var num$2 = $thiz.I;
      var t$2 = (((num$2 >> 14) >>> 17) | 0);
      var newOffset$2 = (((32767 & ((num$2 + t$2) | 0)) - t$2) | 0);
      $thiz.x = (($thiz.x - (($thiz.I - newOffset$2) | 0)) | 0);
      $thiz.I = newOffset$2;
      if (((($thiz.x >>> 15) | 0) === 0)) {
        $thiz.T = 3;
      }
    } else {
      if ((i$3 > 0)) {
        a = $m_ju_Arrays$().aL(a, i$3, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.T >= 3)) {
    if ((a === null)) {
      a = $thiz.S;
    }
    var i$4 = (31 & (($thiz.I >>> 10) | 0));
    if (($thiz.T === 3)) {
      if ((i$4 > 0)) {
        var src$3 = a;
        var dest$3 = a;
        var length$3 = ((32 - i$4) | 0);
        src$3.r(i$4, dest$3, 0, length$3);
      }
      $thiz.S = a;
      var num$3 = $thiz.I;
      var t$3 = (((num$3 >> 9) >>> 22) | 0);
      var newOffset$3 = (((1023 & ((num$3 + t$3) | 0)) - t$3) | 0);
      $thiz.x = (($thiz.x - (($thiz.I - newOffset$3) | 0)) | 0);
      $thiz.I = newOffset$3;
      if (((($thiz.x >>> 10) | 0) === 0)) {
        $thiz.T = 2;
      }
    } else {
      if ((i$4 > 0)) {
        a = $m_ju_Arrays$().aL(a, i$4, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.T >= 2)) {
    if ((a === null)) {
      a = $thiz.H;
    }
    var i$5 = (31 & (($thiz.I >>> 5) | 0));
    if (($thiz.T === 2)) {
      if ((i$5 > 0)) {
        var src$4 = a;
        var dest$4 = a;
        var length$4 = ((32 - i$5) | 0);
        src$4.r(i$5, dest$4, 0, length$4);
      }
      $thiz.H = a;
      var num$4 = $thiz.I;
      var t$4 = (((num$4 >> 4) >>> 27) | 0);
      var newOffset$4 = (((31 & ((num$4 + t$4) | 0)) - t$4) | 0);
      $thiz.x = (($thiz.x - (($thiz.I - newOffset$4) | 0)) | 0);
      $thiz.I = newOffset$4;
      if (((($thiz.x >>> 5) | 0) === 0)) {
        $thiz.T = 1;
      }
    } else {
      if ((i$5 > 0)) {
        a = $m_ju_Arrays$().aL(a, i$5, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.T >= 1)) {
    if ((a === null)) {
      a = $thiz.ag;
    }
    var i$6 = (31 & $thiz.I);
    if (($thiz.T === 1)) {
      if ((i$6 > 0)) {
        var src$5 = a;
        var dest$5 = a;
        var length$5 = ((32 - i$6) | 0);
        src$5.r(i$6, dest$5, 0, length$5);
      }
      $thiz.ag = a;
      $thiz.E = (($thiz.E - $thiz.I) | 0);
      $thiz.I = 0;
    } else {
      if ((i$6 > 0)) {
        a = $m_ju_Arrays$().aL(a, i$6, 32);
      }
      aParent.a[0] = a;
    }
  }
  $thiz.hB = false;
}
function $p_sci_VectorBuilder__addArr1__AO__V($thiz, data) {
  var dl = data.a.length;
  if ((dl > 0)) {
    if (($thiz.E === 32)) {
      $p_sci_VectorBuilder__advance__V($thiz);
    }
    var a = ((32 - $thiz.E) | 0);
    var copy1 = ((a < dl) ? a : dl);
    var copy2 = ((dl - copy1) | 0);
    var dest = $thiz.ag;
    var destPos = $thiz.E;
    data.r(0, dest, destPos, copy1);
    $thiz.E = (($thiz.E + copy1) | 0);
    if ((copy2 > 0)) {
      $p_sci_VectorBuilder__advance__V($thiz);
      var dest$1 = $thiz.ag;
      data.r(copy1, dest$1, 0, copy2);
      $thiz.E = (($thiz.E + copy2) | 0);
    }
  }
}
function $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice, dim) {
  if ((slice.a.length === 0)) {
    return (void 0);
  }
  if (($thiz.E === 32)) {
    $p_sci_VectorBuilder__advance__V($thiz);
  }
  var sl = slice.a.length;
  switch (dim) {
    case 2: {
      var a = (31 & ((((1024 - $thiz.x) | 0) >>> 5) | 0));
      var copy1 = ((a < sl) ? a : sl);
      var copy2 = ((sl - copy1) | 0);
      var destPos = (31 & (($thiz.x >>> 5) | 0));
      var dest = $thiz.H;
      slice.r(0, dest, destPos, copy1);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1 << 5));
      if ((copy2 > 0)) {
        var dest$1 = $thiz.H;
        slice.r(copy1, dest$1, 0, copy2);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2 << 5));
      }
      break;
    }
    case 3: {
      var num = $thiz.x;
      var t = (((num >> 9) >>> 22) | 0);
      if (((((1023 & ((num + t) | 0)) - t) | 0) !== 0)) {
        var len = slice.a.length;
        var i = 0;
        if ((slice !== null)) {
          while ((i < len)) {
            $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice.a[i], 2);
            i = ((1 + i) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$1 = (31 & ((((32768 - $thiz.x) | 0) >>> 10) | 0));
      var copy1$2 = ((a$1 < sl) ? a$1 : sl);
      var copy2$2 = ((sl - copy1$2) | 0);
      var destPos$2 = (31 & (($thiz.x >>> 10) | 0));
      var dest$2 = $thiz.S;
      slice.r(0, dest$2, destPos$2, copy1$2);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$2 << 10));
      if ((copy2$2 > 0)) {
        var dest$3 = $thiz.S;
        slice.r(copy1$2, dest$3, 0, copy2$2);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$2 << 10));
      }
      break;
    }
    case 4: {
      var num$1 = $thiz.x;
      var t$1 = (((num$1 >> 14) >>> 17) | 0);
      if (((((32767 & ((num$1 + t$1) | 0)) - t$1) | 0) !== 0)) {
        var len$1 = slice.a.length;
        var i$1 = 0;
        if ((slice !== null)) {
          while ((i$1 < len$1)) {
            $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice.a[i$1], 3);
            i$1 = ((1 + i$1) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$2 = (31 & ((((1048576 - $thiz.x) | 0) >>> 15) | 0));
      var copy1$3 = ((a$2 < sl) ? a$2 : sl);
      var copy2$3 = ((sl - copy1$3) | 0);
      var destPos$3 = (31 & (($thiz.x >>> 15) | 0));
      var dest$4 = $thiz.a9;
      slice.r(0, dest$4, destPos$3, copy1$3);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$3 << 15));
      if ((copy2$3 > 0)) {
        var dest$5 = $thiz.a9;
        slice.r(copy1$3, dest$5, 0, copy2$3);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$3 << 15));
      }
      break;
    }
    case 5: {
      var num$2 = $thiz.x;
      var t$2 = (((num$2 >> 19) >>> 12) | 0);
      if (((((1048575 & ((num$2 + t$2) | 0)) - t$2) | 0) !== 0)) {
        var len$2 = slice.a.length;
        var i$2 = 0;
        if ((slice !== null)) {
          while ((i$2 < len$2)) {
            $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice.a[i$2], 4);
            i$2 = ((1 + i$2) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$3 = (31 & ((((33554432 - $thiz.x) | 0) >>> 20) | 0));
      var copy1$4 = ((a$3 < sl) ? a$3 : sl);
      var copy2$4 = ((sl - copy1$4) | 0);
      var destPos$4 = (31 & (($thiz.x >>> 20) | 0));
      var dest$6 = $thiz.aD;
      slice.r(0, dest$6, destPos$4, copy1$4);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$4 << 20));
      if ((copy2$4 > 0)) {
        var dest$7 = $thiz.aD;
        slice.r(copy1$4, dest$7, 0, copy2$4);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$4 << 20));
      }
      break;
    }
    case 6: {
      var num$3 = $thiz.x;
      var t$3 = (((num$3 >> 24) >>> 7) | 0);
      if (((((33554431 & ((num$3 + t$3) | 0)) - t$3) | 0) !== 0)) {
        var len$3 = slice.a.length;
        var i$3 = 0;
        if ((slice !== null)) {
          while ((i$3 < len$3)) {
            $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice.a[i$3], 5);
            i$3 = ((1 + i$3) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var destPos$5 = (($thiz.x >>> 25) | 0);
      if ((((destPos$5 + sl) | 0) > 64)) {
        throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "exceeding 2^31 elements");
      }
      var dest$8 = $thiz.bm;
      slice.r(0, dest$8, destPos$5, sl);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (sl << 25));
      break;
    }
    default: {
      throw new $c_s_MatchError(dim);
    }
  }
}
function $p_sci_VectorBuilder__addVector__sci_Vector__sci_VectorBuilder($thiz, xs) {
  var sliceCount = xs.dE();
  var sliceIdx = 0;
  while ((sliceIdx < sliceCount)) {
    var slice = xs.dT(sliceIdx);
    matchResult26: {
      var idx = sliceIdx;
      var c = (((sliceCount + ((sliceCount >>> 31) | 0)) | 0) >> 1);
      var a = ((idx - c) | 0);
      var sign = (a >> 31);
      var x37 = ((((1 + c) | 0) - (((a ^ sign) - sign) | 0)) | 0);
      if ((x37 === 1)) {
        $p_sci_VectorBuilder__addArr1__AO__V($thiz, slice);
        break matchResult26;
      }
      if ((($thiz.E === 32) || ($thiz.E === 0))) {
        $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice, x37);
        break matchResult26;
      }
      $m_sci_VectorStatics$().jb(((x37 - 2) | 0), slice, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((data$3) => {
        $p_sci_VectorBuilder__addArr1__AO__V($thiz, data$3);
      })));
    }
    sliceIdx = ((1 + sliceIdx) | 0);
  }
  return $thiz;
}
function $p_sci_VectorBuilder__advance__V($thiz) {
  var idx = ((32 + $thiz.x) | 0);
  var xor = (idx ^ $thiz.x);
  $thiz.x = idx;
  $thiz.E = 0;
  $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor);
}
function $p_sci_VectorBuilder__advanceN__I__V($thiz, n) {
  if ((n > 0)) {
    var idx = (($thiz.x + n) | 0);
    var xor = (idx ^ $thiz.x);
    $thiz.x = idx;
    $thiz.E = 0;
    $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor);
  }
}
function $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor) {
  if ((xor <= 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((((((((((((((((("advance1(" + idx) + ", ") + xor) + "): a1=") + $thiz.ag) + ", a2=") + $thiz.H) + ", a3=") + $thiz.S) + ", a4=") + $thiz.a9) + ", a5=") + $thiz.aD) + ", a6=") + $thiz.bm) + ", depth=") + $thiz.T));
  } else if ((xor < 1024)) {
    if (($thiz.T <= 1)) {
      $thiz.H = new ($d_O.r().r().C)(32);
      $thiz.H.a[0] = $thiz.ag;
      $thiz.T = 2;
    }
    $thiz.ag = new $ac_O(32);
    $thiz.H.a[(31 & ((idx >>> 5) | 0))] = $thiz.ag;
  } else if ((xor < 32768)) {
    if (($thiz.T <= 2)) {
      $thiz.S = new ($d_O.r().r().r().C)(32);
      $thiz.S.a[0] = $thiz.H;
      $thiz.T = 3;
    }
    $thiz.ag = new $ac_O(32);
    $thiz.H = new ($d_O.r().r().C)(32);
    $thiz.H.a[(31 & ((idx >>> 5) | 0))] = $thiz.ag;
    $thiz.S.a[(31 & ((idx >>> 10) | 0))] = $thiz.H;
  } else if ((xor < 1048576)) {
    if (($thiz.T <= 3)) {
      $thiz.a9 = new ($d_O.r().r().r().r().C)(32);
      $thiz.a9.a[0] = $thiz.S;
      $thiz.T = 4;
    }
    $thiz.ag = new $ac_O(32);
    $thiz.H = new ($d_O.r().r().C)(32);
    $thiz.S = new ($d_O.r().r().r().C)(32);
    $thiz.H.a[(31 & ((idx >>> 5) | 0))] = $thiz.ag;
    $thiz.S.a[(31 & ((idx >>> 10) | 0))] = $thiz.H;
    $thiz.a9.a[(31 & ((idx >>> 15) | 0))] = $thiz.S;
  } else if ((xor < 33554432)) {
    if (($thiz.T <= 4)) {
      $thiz.aD = new ($d_O.r().r().r().r().r().C)(32);
      $thiz.aD.a[0] = $thiz.a9;
      $thiz.T = 5;
    }
    $thiz.ag = new $ac_O(32);
    $thiz.H = new ($d_O.r().r().C)(32);
    $thiz.S = new ($d_O.r().r().r().C)(32);
    $thiz.a9 = new ($d_O.r().r().r().r().C)(32);
    $thiz.H.a[(31 & ((idx >>> 5) | 0))] = $thiz.ag;
    $thiz.S.a[(31 & ((idx >>> 10) | 0))] = $thiz.H;
    $thiz.a9.a[(31 & ((idx >>> 15) | 0))] = $thiz.S;
    $thiz.aD.a[(31 & ((idx >>> 20) | 0))] = $thiz.a9;
  } else {
    if (($thiz.T <= 5)) {
      $thiz.bm = new ($d_O.r().r().r().r().r().r().C)(64);
      $thiz.bm.a[0] = $thiz.aD;
      $thiz.T = 6;
    }
    $thiz.ag = new $ac_O(32);
    $thiz.H = new ($d_O.r().r().C)(32);
    $thiz.S = new ($d_O.r().r().r().C)(32);
    $thiz.a9 = new ($d_O.r().r().r().r().C)(32);
    $thiz.aD = new ($d_O.r().r().r().r().r().C)(32);
    $thiz.H.a[(31 & ((idx >>> 5) | 0))] = $thiz.ag;
    $thiz.S.a[(31 & ((idx >>> 10) | 0))] = $thiz.H;
    $thiz.a9.a[(31 & ((idx >>> 15) | 0))] = $thiz.S;
    $thiz.aD.a[(31 & ((idx >>> 20) | 0))] = $thiz.a9;
    $thiz.bm.a[((idx >>> 25) | 0)] = $thiz.aD;
  }
}
/** @constructor */
function $c_sci_VectorBuilder() {
  this.bm = null;
  this.aD = null;
  this.a9 = null;
  this.S = null;
  this.H = null;
  this.ag = null;
  this.E = 0;
  this.x = 0;
  this.I = 0;
  this.hB = false;
  this.T = 0;
  this.ag = new $ac_O(32);
  this.E = 0;
  this.x = 0;
  this.I = 0;
  this.hB = false;
  this.T = 1;
}
$p = $c_sci_VectorBuilder.prototype = new $h_O();
$p.constructor = $c_sci_VectorBuilder;
/** @constructor */
function $h_sci_VectorBuilder() {
}
$h_sci_VectorBuilder.prototype = $p;
$p.bj = (function(size) {
});
$p.pv = (function(prefix1) {
  this.T = 1;
  var i = prefix1.a.length;
  this.E = (31 & i);
  this.x = ((i - this.E) | 0);
  this.ag = ((prefix1.a.length === 32) ? prefix1 : $m_ju_Arrays$().aL(prefix1, 0, 32));
  if (((this.E === 0) && (this.x > 0))) {
    this.E = 32;
    this.x = ((this.x - 32) | 0);
  }
});
$p.mX = (function(v) {
  var x28 = v.dE();
  switch (x28) {
    case 0: {
      break;
    }
    case 1: {
      this.T = 1;
      var i = v.c.a.length;
      this.E = (31 & i);
      this.x = ((i - this.E) | 0);
      var a = v.c;
      this.ag = ((a.a.length === 32) ? a : $m_ju_Arrays$().aL(a, 0, 32));
      break;
    }
    case 3: {
      var d2 = v.bl;
      var a$1 = v.h;
      this.ag = ((a$1.a.length === 32) ? a$1 : $m_ju_Arrays$().aL(a$1, 0, 32));
      this.T = 2;
      this.I = ((32 - v.bM) | 0);
      var i$1 = ((v.j + this.I) | 0);
      this.E = (31 & i$1);
      this.x = ((i$1 - this.E) | 0);
      this.H = new ($d_O.r().r().C)(32);
      this.H.a[0] = v.c;
      var dest = this.H;
      var length = d2.a.length;
      d2.r(0, dest, 1, length);
      this.H.a[((1 + d2.a.length) | 0)] = this.ag;
      break;
    }
    case 5: {
      var d3 = v.aT;
      var s2 = v.b1;
      var a$2 = v.h;
      this.ag = ((a$2.a.length === 32) ? a$2 : $m_ju_Arrays$().aL(a$2, 0, 32));
      this.T = 3;
      this.I = ((1024 - v.b9) | 0);
      var i$2 = ((v.j + this.I) | 0);
      this.E = (31 & i$2);
      this.x = ((i$2 - this.E) | 0);
      this.S = new ($d_O.r().r().r().C)(32);
      this.S.a[0] = $m_sci_VectorStatics$().z(v.c, v.bx);
      var dest$1 = this.S;
      var length$1 = d3.a.length;
      d3.r(0, dest$1, 1, length$1);
      this.H = $m_ju_Arrays$().ab(s2, 32);
      this.S.a[((1 + d3.a.length) | 0)] = this.H;
      this.H.a[s2.a.length] = this.ag;
      break;
    }
    case 7: {
      var d4 = v.ap;
      var s3 = v.ax;
      var s2$2 = v.aw;
      var a$3 = v.h;
      this.ag = ((a$3.a.length === 32) ? a$3 : $m_ju_Arrays$().aL(a$3, 0, 32));
      this.T = 4;
      this.I = ((32768 - v.aI) | 0);
      var i$3 = ((v.j + this.I) | 0);
      this.E = (31 & i$3);
      this.x = ((i$3 - this.E) | 0);
      this.a9 = new ($d_O.r().r().r().r().C)(32);
      this.a9.a[0] = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(v.c, v.b3), v.b4);
      var dest$2 = this.a9;
      var length$2 = d4.a.length;
      d4.r(0, dest$2, 1, length$2);
      this.S = $m_ju_Arrays$().ab(s3, 32);
      this.H = $m_ju_Arrays$().ab(s2$2, 32);
      this.a9.a[((1 + d4.a.length) | 0)] = this.S;
      this.S.a[s3.a.length] = this.H;
      this.H.a[s2$2.a.length] = this.ag;
      break;
    }
    case 9: {
      var d5 = v.a3;
      var s4 = v.a7;
      var s3$2 = v.a6;
      var s2$3 = v.a5;
      var a$4 = v.h;
      this.ag = ((a$4.a.length === 32) ? a$4 : $m_ju_Arrays$().aL(a$4, 0, 32));
      this.T = 5;
      this.I = ((1048576 - v.ae) | 0);
      var i$4 = ((v.j + this.I) | 0);
      this.E = (31 & i$4);
      this.x = ((i$4 - this.E) | 0);
      this.aD = new ($d_O.r().r().r().r().r().C)(32);
      this.aD.a[0] = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(v.c, v.az), v.aA), v.aB);
      var dest$3 = this.aD;
      var length$3 = d5.a.length;
      d5.r(0, dest$3, 1, length$3);
      this.a9 = $m_ju_Arrays$().ab(s4, 32);
      this.S = $m_ju_Arrays$().ab(s3$2, 32);
      this.H = $m_ju_Arrays$().ab(s2$3, 32);
      this.aD.a[((1 + d5.a.length) | 0)] = this.a9;
      this.a9.a[s4.a.length] = this.S;
      this.S.a[s3$2.a.length] = this.H;
      this.H.a[s2$3.a.length] = this.ag;
      break;
    }
    case 11: {
      var d6 = v.W;
      var s5 = v.a1;
      var s4$2 = v.a0;
      var s3$3 = v.Z;
      var s2$4 = v.Y;
      var a$5 = v.h;
      this.ag = ((a$5.a.length === 32) ? a$5 : $m_ju_Arrays$().aL(a$5, 0, 32));
      this.T = 6;
      this.I = ((33554432 - v.a8) | 0);
      var i$5 = ((v.j + this.I) | 0);
      this.E = (31 & i$5);
      this.x = ((i$5 - this.E) | 0);
      this.bm = new ($d_O.r().r().r().r().r().r().C)(64);
      this.bm.a[0] = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(v.c, v.aj), v.ak), v.al), v.am);
      var dest$4 = this.bm;
      var length$4 = d6.a.length;
      d6.r(0, dest$4, 1, length$4);
      this.aD = $m_ju_Arrays$().ab(s5, 32);
      this.a9 = $m_ju_Arrays$().ab(s4$2, 32);
      this.S = $m_ju_Arrays$().ab(s3$3, 32);
      this.H = $m_ju_Arrays$().ab(s2$4, 32);
      this.bm.a[((1 + d6.a.length) | 0)] = this.aD;
      this.aD.a[s5.a.length] = this.a9;
      this.a9.a[s4$2.a.length] = this.S;
      this.S.a[s3$3.a.length] = this.H;
      this.H.a[s2$4.a.length] = this.ag;
      break;
    }
    default: {
      throw new $c_s_MatchError(x28);
    }
  }
  if (((this.E === 0) && (this.x > 0))) {
    this.E = 32;
    this.x = ((this.x - 32) | 0);
  }
  return this;
});
$p.ou = (function(before, bigVector) {
  if (((this.E !== 0) || (this.x !== 0))) {
    throw new $c_jl_UnsupportedOperationException("A non-empty VectorBuilder cannot be aligned retrospectively. Please call .reset() or use a new VectorBuilder.");
  }
  matchResult24: {
    var \u03b41$___1;
    var \u03b41$___2;
    if ($m_sci_Vector0$().m(bigVector)) {
      var \u03b41$___1 = 0;
      var \u03b41$___2 = 1;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector1)) {
      var \u03b41$___1 = 0;
      var \u03b41$___2 = 1;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector2)) {
      var \u03b41$___1 = bigVector.bM;
      var \u03b41$___2 = 32;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector3)) {
      var \u03b41$___1 = bigVector.b9;
      var \u03b41$___2 = 1024;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector4)) {
      var \u03b41$___1 = bigVector.aI;
      var \u03b41$___2 = 32768;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector5)) {
      var \u03b41$___1 = bigVector.ae;
      var \u03b41$___2 = 1048576;
      break matchResult24;
    }
    if ((bigVector instanceof $c_sci_Vector6)) {
      var \u03b41$___1 = bigVector.a8;
      var \u03b41$___2 = 33554432;
      break matchResult24;
    }
    throw new $c_s_MatchError(bigVector);
  }
  var prefixLength = (\u03b41$___1 | 0);
  var maxPrefixLength = (\u03b41$___2 | 0);
  if ((maxPrefixLength === 1)) {
    return this;
  }
  var overallPrefixLength = ((((before + prefixLength) | 0) % $checkIntDivisor(maxPrefixLength)) | 0);
  this.I = ((((maxPrefixLength - overallPrefixLength) | 0) % $checkIntDivisor(maxPrefixLength)) | 0);
  $p_sci_VectorBuilder__advanceN__I__V(this, ((-32) & this.I));
  this.E = (31 & this.I);
  this.hB = true;
  return this;
});
$p.gW = (function(elem) {
  if ((this.E === 32)) {
    $p_sci_VectorBuilder__advance__V(this);
  }
  this.ag.a[this.E] = elem;
  this.E = ((1 + this.E) | 0);
  return this;
});
$p.gi = (function(xs) {
  return ((xs instanceof $c_sci_Vector) ? ((((this.E === 0) && (this.x === 0)) && (!this.hB)) ? this.mX(xs) : $p_sci_VectorBuilder__addVector__sci_Vector__sci_VectorBuilder(this, xs)) : $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, xs));
});
$p.eR = (function() {
  if (this.hB) {
    $p_sci_VectorBuilder__leftAlignPrefix__V(this);
  }
  var len = ((this.E + this.x) | 0);
  var realLen = ((len - this.I) | 0);
  if ((realLen === 0)) {
    $m_sci_Vector$();
    return $m_sci_Vector0$();
  } else if ((len < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("Vector cannot have negative size " + len));
  } else if ((len <= 32)) {
    var a = this.ag;
    return new $c_sci_Vector1(((a.a.length === realLen) ? a : $m_ju_Arrays$().ab(a, realLen)));
  } else if ((len <= 1024)) {
    var i1 = (31 & ((len - 1) | 0));
    var i2 = ((((len - 1) | 0) >>> 5) | 0);
    var data = $m_ju_Arrays$().aL(this.H, 1, i2);
    var prefix1 = this.H.a[0];
    var a$1 = this.H.a[i2];
    var len$1 = ((1 + i1) | 0);
    var suffix1 = ((a$1.a.length === len$1) ? a$1 : $m_ju_Arrays$().ab(a$1, len$1));
    return new $c_sci_Vector2(prefix1, ((32 - this.I) | 0), data, suffix1, realLen);
  } else if ((len <= 32768)) {
    var i1$2 = (31 & ((len - 1) | 0));
    var i2$2 = (31 & ((((len - 1) | 0) >>> 5) | 0));
    var i3 = ((((len - 1) | 0) >>> 10) | 0);
    var data$2 = $m_ju_Arrays$().aL(this.S, 1, i3);
    var a$2 = this.S.a[0];
    var prefix2 = $m_ju_Arrays$().aL(a$2, 1, a$2.a.length);
    var prefix1$2 = this.S.a[0].a[0];
    var suffix2 = $m_ju_Arrays$().ab(this.S.a[i3], i2$2);
    var a$3 = this.S.a[i3].a[i2$2];
    var len$2 = ((1 + i1$2) | 0);
    var suffix1$2 = ((a$3.a.length === len$2) ? a$3 : $m_ju_Arrays$().ab(a$3, len$2));
    var len1 = prefix1$2.a.length;
    return new $c_sci_Vector3(prefix1$2, len1, prefix2, ((len1 + (prefix2.a.length << 5)) | 0), data$2, suffix2, suffix1$2, realLen);
  } else if ((len <= 1048576)) {
    var i1$3 = (31 & ((len - 1) | 0));
    var i2$3 = (31 & ((((len - 1) | 0) >>> 5) | 0));
    var i3$2 = (31 & ((((len - 1) | 0) >>> 10) | 0));
    var i4 = ((((len - 1) | 0) >>> 15) | 0);
    var data$3 = $m_ju_Arrays$().aL(this.a9, 1, i4);
    var a$4 = this.a9.a[0];
    var prefix3 = $m_ju_Arrays$().aL(a$4, 1, a$4.a.length);
    var a$5 = this.a9.a[0].a[0];
    var prefix2$2 = $m_ju_Arrays$().aL(a$5, 1, a$5.a.length);
    var prefix1$3 = this.a9.a[0].a[0].a[0];
    var suffix3 = $m_ju_Arrays$().ab(this.a9.a[i4], i3$2);
    var suffix2$2 = $m_ju_Arrays$().ab(this.a9.a[i4].a[i3$2], i2$3);
    var a$6 = this.a9.a[i4].a[i3$2].a[i2$3];
    var len$3 = ((1 + i1$3) | 0);
    var suffix1$3 = ((a$6.a.length === len$3) ? a$6 : $m_ju_Arrays$().ab(a$6, len$3));
    var len1$2 = prefix1$3.a.length;
    var len12$2 = ((len1$2 + (prefix2$2.a.length << 5)) | 0);
    return new $c_sci_Vector4(prefix1$3, len1$2, prefix2$2, len12$2, prefix3, ((len12$2 + (prefix3.a.length << 10)) | 0), data$3, suffix3, suffix2$2, suffix1$3, realLen);
  } else if ((len <= 33554432)) {
    var i1$4 = (31 & ((len - 1) | 0));
    var i2$4 = (31 & ((((len - 1) | 0) >>> 5) | 0));
    var i3$3 = (31 & ((((len - 1) | 0) >>> 10) | 0));
    var i4$2 = (31 & ((((len - 1) | 0) >>> 15) | 0));
    var i5 = ((((len - 1) | 0) >>> 20) | 0);
    var data$4 = $m_ju_Arrays$().aL(this.aD, 1, i5);
    var a$7 = this.aD.a[0];
    var prefix4 = $m_ju_Arrays$().aL(a$7, 1, a$7.a.length);
    var a$8 = this.aD.a[0].a[0];
    var prefix3$2 = $m_ju_Arrays$().aL(a$8, 1, a$8.a.length);
    var a$9 = this.aD.a[0].a[0].a[0];
    var prefix2$3 = $m_ju_Arrays$().aL(a$9, 1, a$9.a.length);
    var prefix1$4 = this.aD.a[0].a[0].a[0].a[0];
    var suffix4 = $m_ju_Arrays$().ab(this.aD.a[i5], i4$2);
    var suffix3$2 = $m_ju_Arrays$().ab(this.aD.a[i5].a[i4$2], i3$3);
    var suffix2$3 = $m_ju_Arrays$().ab(this.aD.a[i5].a[i4$2].a[i3$3], i2$4);
    var a$10 = this.aD.a[i5].a[i4$2].a[i3$3].a[i2$4];
    var len$4 = ((1 + i1$4) | 0);
    var suffix1$4 = ((a$10.a.length === len$4) ? a$10 : $m_ju_Arrays$().ab(a$10, len$4));
    var len1$3 = prefix1$4.a.length;
    var len12$3 = ((len1$3 + (prefix2$3.a.length << 5)) | 0);
    var len123$2 = ((len12$3 + (prefix3$2.a.length << 10)) | 0);
    return new $c_sci_Vector5(prefix1$4, len1$3, prefix2$3, len12$3, prefix3$2, len123$2, prefix4, ((len123$2 + (prefix4.a.length << 15)) | 0), data$4, suffix4, suffix3$2, suffix2$3, suffix1$4, realLen);
  } else {
    var i1$5 = (31 & ((len - 1) | 0));
    var i2$5 = (31 & ((((len - 1) | 0) >>> 5) | 0));
    var i3$4 = (31 & ((((len - 1) | 0) >>> 10) | 0));
    var i4$3 = (31 & ((((len - 1) | 0) >>> 15) | 0));
    var i5$2 = (31 & ((((len - 1) | 0) >>> 20) | 0));
    var i6 = ((((len - 1) | 0) >>> 25) | 0);
    var data$5 = $m_ju_Arrays$().aL(this.bm, 1, i6);
    var a$11 = this.bm.a[0];
    var prefix5 = $m_ju_Arrays$().aL(a$11, 1, a$11.a.length);
    var a$12 = this.bm.a[0].a[0];
    var prefix4$2 = $m_ju_Arrays$().aL(a$12, 1, a$12.a.length);
    var a$13 = this.bm.a[0].a[0].a[0];
    var prefix3$3 = $m_ju_Arrays$().aL(a$13, 1, a$13.a.length);
    var a$14 = this.bm.a[0].a[0].a[0].a[0];
    var prefix2$4 = $m_ju_Arrays$().aL(a$14, 1, a$14.a.length);
    var prefix1$5 = this.bm.a[0].a[0].a[0].a[0].a[0];
    var suffix5 = $m_ju_Arrays$().ab(this.bm.a[i6], i5$2);
    var suffix4$2 = $m_ju_Arrays$().ab(this.bm.a[i6].a[i5$2], i4$3);
    var suffix3$3 = $m_ju_Arrays$().ab(this.bm.a[i6].a[i5$2].a[i4$3], i3$4);
    var suffix2$4 = $m_ju_Arrays$().ab(this.bm.a[i6].a[i5$2].a[i4$3].a[i3$4], i2$5);
    var a$15 = this.bm.a[i6].a[i5$2].a[i4$3].a[i3$4].a[i2$5];
    var len$5 = ((1 + i1$5) | 0);
    var suffix1$5 = ((a$15.a.length === len$5) ? a$15 : $m_ju_Arrays$().ab(a$15, len$5));
    var len1$4 = prefix1$5.a.length;
    var len12$4 = ((len1$4 + (prefix2$4.a.length << 5)) | 0);
    var len123$3 = ((len12$4 + (prefix3$3.a.length << 10)) | 0);
    var len1234$2 = ((len123$3 + (prefix4$2.a.length << 15)) | 0);
    return new $c_sci_Vector6(prefix1$5, len1$4, prefix2$4, len12$4, prefix3$3, len123$3, prefix4$2, len1234$2, prefix5, ((len1234$2 + (prefix5.a.length << 20)) | 0), data$5, suffix5, suffix4$2, suffix3$3, suffix2$4, suffix1$5, realLen);
  }
});
$p.t = (function() {
  return (((((((("VectorBuilder(len1=" + this.E) + ", lenRest=") + this.x) + ", offset=") + this.I) + ", depth=") + this.T) + ")");
});
$p.aa = (function(elem) {
  return this.gW(elem);
});
$p.bq = (function(elems) {
  return this.gi(elems);
});
$p.aS = (function() {
  return this.eR();
});
var $d_sci_VectorBuilder = new $TypeData().i($c_sci_VectorBuilder, "scala.collection.immutable.VectorBuilder", ({
  fr: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1
}));
/** @constructor */
function $c_scm_ArrayBuffer$() {
  this.lV = null;
  $n_scm_ArrayBuffer$ = this;
  this.lV = new $ac_O(0);
}
$p = $c_scm_ArrayBuffer$.prototype = new $h_O();
$p.constructor = $c_scm_ArrayBuffer$;
/** @constructor */
function $h_scm_ArrayBuffer$() {
}
$h_scm_ArrayBuffer$.prototype = $p;
$p.pi = (function(coll) {
  var k = coll.q();
  if ((k >= 0)) {
    var array = this.ne(this.lV, 0, k);
    var actual = ($is_sc_Iterable(coll) ? coll.bb(array, 0, 2147483647) : coll.d().bb(array, 0, 2147483647));
    if ((actual !== k)) {
      throw new $c_jl_IllegalStateException(((("Copied " + actual) + " of ") + k));
    }
    return $ct_scm_ArrayBuffer__AO__I__(new $c_scm_ArrayBuffer(), array, k);
  } else {
    return $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer()).mi(coll);
  }
});
$p.X = (function() {
  return new $c_scm_ArrayBuffer$$anon$1();
});
$p.q9 = (function(arrayLen, targetLen) {
  if ((targetLen < 0)) {
    throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), ((((("Overflow while resizing array of array-backed collection. Requested length: " + targetLen) + "; current length: ") + arrayLen) + "; increase: ") + ((targetLen - arrayLen) | 0)));
  } else if ((targetLen <= arrayLen)) {
    return (-1);
  } else {
    if ((targetLen > 2147483639)) {
      throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), ((("Array of array-backed collection exceeds VM length limit of 2147483639. Requested length: " + targetLen) + "; current length: ") + arrayLen));
    }
    if ((arrayLen > 1073741819)) {
      return 2147483639;
    } else {
      var x = (arrayLen << 1);
      var y = ((x > 16) ? x : 16);
      return ((targetLen > y) ? targetLen : y);
    }
  }
});
$p.ne = (function(array, curSize, targetSize) {
  var newLen = this.q9(array.a.length, targetSize);
  if ((newLen < 0)) {
    return array;
  } else {
    var res = new $ac_O(newLen);
    array.r(0, res, 0, curSize);
    return res;
  }
});
$p.aM = (function(source) {
  return this.pi(source);
});
$p.cc = (function() {
  return $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
});
var $d_scm_ArrayBuffer$ = new $TypeData().i($c_scm_ArrayBuffer$, "scala.collection.mutable.ArrayBuffer$", ({
  fv: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_scm_ArrayBuffer$;
function $m_scm_ArrayBuffer$() {
  if ((!$n_scm_ArrayBuffer$)) {
    $n_scm_ArrayBuffer$ = new $c_scm_ArrayBuffer$();
  }
  return $n_scm_ArrayBuffer$;
}
/** @constructor */
function $c_scm_ArrayBuffer$$anon$1() {
  this.e5 = null;
  $ct_scm_GrowableBuilder__scm_Growable__(this, ($m_scm_ArrayBuffer$(), $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer())));
}
$p = $c_scm_ArrayBuffer$$anon$1.prototype = new $h_scm_GrowableBuilder();
$p.constructor = $c_scm_ArrayBuffer$$anon$1;
/** @constructor */
function $h_scm_ArrayBuffer$$anon$1() {
}
$h_scm_ArrayBuffer$$anon$1.prototype = $p;
$p.bj = (function(size) {
  this.e5.bj(size);
});
var $d_scm_ArrayBuffer$$anon$1 = new $TypeData().i($c_scm_ArrayBuffer$$anon$1, "scala.collection.mutable.ArrayBuffer$$anon$1", ({
  fw: 1,
  aK: 1,
  C: 1,
  D: 1,
  K: 1
}));
/** @constructor */
function $c_scm_ArrayDeque$() {
}
$p = $c_scm_ArrayDeque$.prototype = new $h_O();
$p.constructor = $c_scm_ArrayDeque$;
/** @constructor */
function $h_scm_ArrayDeque$() {
}
$h_scm_ArrayDeque$.prototype = $p;
$p.pj = (function(coll) {
  var s = coll.q();
  if ((s >= 0)) {
    var array = this.j7(s);
    var actual = ($is_sc_Iterable(coll) ? coll.bb(array, 0, 2147483647) : coll.d().bb(array, 0, 2147483647));
    if ((actual !== s)) {
      throw new $c_jl_IllegalStateException(((("Copied " + actual) + " of ") + s));
    }
    return $ct_scm_ArrayDeque__AO__I__I__(new $c_scm_ArrayDeque(), array, 0, s);
  } else {
    return $ct_scm_ArrayDeque__I__(new $c_scm_ArrayDeque(), 16).j4(coll);
  }
});
$p.X = (function() {
  return new $c_scm_ArrayDeque$$anon$1();
});
$p.j7 = (function(len) {
  if ((!(len >= 0))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Non-negative array size required");
  }
  var size = ((((-2147483648) >>> Math.clz32(len)) | 0) << 1);
  if ((!(size >= 0))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (("requirement failed: " + "ArrayDeque too big - cannot allocate ArrayDeque of length ") + len));
  }
  return new $ac_O(((size > 16) ? size : 16));
});
$p.aM = (function(source) {
  return this.pj(source);
});
$p.cc = (function() {
  return $ct_scm_ArrayDeque__I__(new $c_scm_ArrayDeque(), 16);
});
var $d_scm_ArrayDeque$ = new $TypeData().i($c_scm_ArrayDeque$, "scala.collection.mutable.ArrayDeque$", ({
  fB: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_scm_ArrayDeque$;
function $m_scm_ArrayDeque$() {
  if ((!$n_scm_ArrayDeque$)) {
    $n_scm_ArrayDeque$ = new $c_scm_ArrayDeque$();
  }
  return $n_scm_ArrayDeque$;
}
/** @constructor */
function $c_scm_ArrayDeque$$anon$1() {
  this.e5 = null;
  $ct_scm_GrowableBuilder__scm_Growable__(this, $ct_scm_ArrayDeque__I__(new $c_scm_ArrayDeque(), 16));
}
$p = $c_scm_ArrayDeque$$anon$1.prototype = new $h_scm_GrowableBuilder();
$p.constructor = $c_scm_ArrayDeque$$anon$1;
/** @constructor */
function $h_scm_ArrayDeque$$anon$1() {
}
$h_scm_ArrayDeque$$anon$1.prototype = $p;
$p.bj = (function(size) {
  var this$1 = this.e5;
  var idx = this$1.aV;
  if (((size > (((this$1.aU - idx) | 0) & ((this$1.Q.a.length - 1) | 0))) && (size >= this$1.Q.a.length))) {
    $p_scm_ArrayDeque__resize__I__V(this$1, size);
  }
});
var $d_scm_ArrayDeque$$anon$1 = new $TypeData().i($c_scm_ArrayDeque$$anon$1, "scala.collection.mutable.ArrayDeque$$anon$1", ({
  fC: 1,
  aK: 1,
  C: 1,
  D: 1,
  K: 1
}));
/** @constructor */
function $c_scm_Buffer$() {
  this.fQ = null;
  $ct_sc_SeqFactory$Delegate__sc_SeqFactory__(this, $m_sjs_js_WrappedArray$());
}
$p = $c_scm_Buffer$.prototype = new $h_sc_SeqFactory$Delegate();
$p.constructor = $c_scm_Buffer$;
/** @constructor */
function $h_scm_Buffer$() {
}
$h_scm_Buffer$.prototype = $p;
var $d_scm_Buffer$ = new $TypeData().i($c_scm_Buffer$, "scala.collection.mutable.Buffer$", ({
  fE: 1,
  aT: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_scm_Buffer$;
function $m_scm_Buffer$() {
  if ((!$n_scm_Buffer$)) {
    $n_scm_Buffer$ = new $c_scm_Buffer$();
  }
  return $n_scm_Buffer$;
}
/** @constructor */
function $c_scm_HashMap$$anon$6(initialCapacity$1, loadFactor$1) {
  this.e5 = null;
  $ct_scm_GrowableBuilder__scm_Growable__(this, $ct_scm_HashMap__I__D__(new $c_scm_HashMap(), initialCapacity$1, loadFactor$1));
}
$p = $c_scm_HashMap$$anon$6.prototype = new $h_scm_GrowableBuilder();
$p.constructor = $c_scm_HashMap$$anon$6;
/** @constructor */
function $h_scm_HashMap$$anon$6() {
}
$h_scm_HashMap$$anon$6.prototype = $p;
$p.bj = (function(size) {
  this.e5.bj(size);
});
var $d_scm_HashMap$$anon$6 = new $TypeData().i($c_scm_HashMap$$anon$6, "scala.collection.mutable.HashMap$$anon$6", ({
  fM: 1,
  aK: 1,
  C: 1,
  D: 1,
  K: 1
}));
function $ct_scm_HashMap$HashMapIterator__scm_HashMap__($thiz, outer) {
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $thiz.hE = outer;
  $thiz.fc = 0;
  $thiz.ew = null;
  $thiz.hF = outer.aK.a.length;
  return $thiz;
}
/** @constructor */
function $c_scm_HashMap$HashMapIterator() {
  this.fc = 0;
  this.ew = null;
  this.hF = 0;
  this.hE = null;
}
$p = $c_scm_HashMap$HashMapIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_scm_HashMap$HashMapIterator;
/** @constructor */
function $h_scm_HashMap$HashMapIterator() {
}
$h_scm_HashMap$HashMapIterator.prototype = $p;
$p.n = (function() {
  if ((this.ew !== null)) {
    return true;
  } else {
    while ((this.fc < this.hF)) {
      var n = this.hE.aK.a[this.fc];
      this.fc = ((1 + this.fc) | 0);
      if ((n !== null)) {
        this.ew = n;
        return true;
      }
    }
    return false;
  }
});
$p.f = (function() {
  if ((!this.n())) {
    return $m_sc_Iterator$().C.f();
  } else {
    var x$proxy14 = this.ew;
    if ((x$proxy14 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    var r = this.ku(x$proxy14);
    var x$proxy15 = this.ew;
    if ((x$proxy15 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    this.ew = x$proxy15.bn;
    return r;
  }
});
function $ct_scm_ImmutableBuilder__sc_IterableOnce__($thiz, empty) {
  $thiz.hG = empty;
  return $thiz;
}
/** @constructor */
function $c_scm_ImmutableBuilder() {
  this.hG = null;
}
$p = $c_scm_ImmutableBuilder.prototype = new $h_O();
$p.constructor = $c_scm_ImmutableBuilder;
/** @constructor */
function $h_scm_ImmutableBuilder() {
}
$h_scm_ImmutableBuilder.prototype = $p;
$p.bq = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
$p.bj = (function(size) {
});
$p.aS = (function() {
  return this.hG;
});
/** @constructor */
function $c_scm_IndexedSeq$() {
  this.fQ = null;
  $ct_sc_SeqFactory$Delegate__sc_SeqFactory__(this, $m_scm_ArrayBuffer$());
}
$p = $c_scm_IndexedSeq$.prototype = new $h_sc_SeqFactory$Delegate();
$p.constructor = $c_scm_IndexedSeq$;
/** @constructor */
function $h_scm_IndexedSeq$() {
}
$h_scm_IndexedSeq$.prototype = $p;
var $d_scm_IndexedSeq$ = new $TypeData().i($c_scm_IndexedSeq$, "scala.collection.mutable.IndexedSeq$", ({
  fP: 1,
  aT: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_scm_IndexedSeq$;
function $m_scm_IndexedSeq$() {
  if ((!$n_scm_IndexedSeq$)) {
    $n_scm_IndexedSeq$ = new $c_scm_IndexedSeq$();
  }
  return $n_scm_IndexedSeq$;
}
/** @constructor */
function $c_scm_ListBuffer$() {
}
$p = $c_scm_ListBuffer$.prototype = new $h_O();
$p.constructor = $c_scm_ListBuffer$;
/** @constructor */
function $h_scm_ListBuffer$() {
}
$h_scm_ListBuffer$.prototype = $p;
$p.X = (function() {
  return $ct_scm_GrowableBuilder__scm_Growable__(new $c_scm_GrowableBuilder(), new $c_scm_ListBuffer());
});
$p.aM = (function(source) {
  return new $c_scm_ListBuffer().kT(source);
});
$p.cc = (function() {
  return new $c_scm_ListBuffer();
});
var $d_scm_ListBuffer$ = new $TypeData().i($c_scm_ListBuffer$, "scala.collection.mutable.ListBuffer$", ({
  fS: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_scm_ListBuffer$;
function $m_scm_ListBuffer$() {
  if ((!$n_scm_ListBuffer$)) {
    $n_scm_ListBuffer$ = new $c_scm_ListBuffer$();
  }
  return $n_scm_ListBuffer$;
}
/** @constructor */
function $c_scm_MutationTracker$CheckedIterator(underlying, mutationCount) {
  this.kb = null;
  this.m4 = null;
  this.m3 = 0;
  this.kb = underlying;
  this.m4 = mutationCount;
  this.m3 = (mutationCount.b6() | 0);
}
$p = $c_scm_MutationTracker$CheckedIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_scm_MutationTracker$CheckedIterator;
/** @constructor */
function $h_scm_MutationTracker$CheckedIterator() {
}
$h_scm_MutationTracker$CheckedIterator.prototype = $p;
$p.n = (function() {
  $m_scm_MutationTracker$().kn(this.m3, (this.m4.b6() | 0), "mutation occurred during iteration");
  return this.kb.n();
});
$p.f = (function() {
  return this.kb.f();
});
var $d_scm_MutationTracker$CheckedIterator = new $TypeData().i($c_scm_MutationTracker$CheckedIterator, "scala.collection.mutable.MutationTracker$CheckedIterator", ({
  fV: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_scm_Queue$() {
}
$p = $c_scm_Queue$.prototype = new $h_O();
$p.constructor = $c_scm_Queue$;
/** @constructor */
function $h_scm_Queue$() {
}
$h_scm_Queue$.prototype = $p;
$p.X = (function() {
  return $ct_scm_GrowableBuilder__scm_Growable__(new $c_scm_GrowableBuilder(), new $c_scm_Queue(16));
});
$p.aM = (function(source) {
  return new $c_scm_Queue(16).j4(source);
});
$p.cc = (function() {
  return new $c_scm_Queue(16);
});
var $d_scm_Queue$ = new $TypeData().i($c_scm_Queue$, "scala.collection.mutable.Queue$", ({
  fZ: 1,
  a: 1,
  G: 1,
  U: 1,
  ac: 1
}));
var $n_scm_Queue$;
function $m_scm_Queue$() {
  if ((!$n_scm_Queue$)) {
    $n_scm_Queue$ = new $c_scm_Queue$();
  }
  return $n_scm_Queue$;
}
function $ct_scm_RedBlackTree$TreeIterator__scm_RedBlackTree$Tree__s_Option__s_Option__s_math_Ordering__($thiz, tree, start, end, ord) {
  $thiz.iQ = end;
  $thiz.kc = ord;
  matchResult11: {
    var $x_1;
    if (($m_s_None$() === start)) {
      var $x_1 = $m_scm_RedBlackTree$().qh(tree.dO);
      break matchResult11;
    }
    if ((start instanceof $c_s_Some)) {
      var from = start.cq;
      var $x_1 = $m_scm_RedBlackTree$().qi(tree.dO, from, ord);
      break matchResult11;
    }
    throw new $c_s_MatchError(start);
  }
  $thiz.ff = $x_1;
  $p_scm_RedBlackTree$TreeIterator__setNullIfAfterEnd__V($thiz);
  return $thiz;
}
function $p_scm_RedBlackTree$TreeIterator__setNullIfAfterEnd__V($thiz) {
  if (((!$thiz.iQ.g()) && ($thiz.ff !== null))) {
    var $x_2 = $thiz.kc;
    var x$proxy136 = $thiz.ff;
    if ((x$proxy136 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    var $x_1 = ($x_2.B(x$proxy136.fe, $thiz.iQ.a4()) >= 0);
  } else {
    var $x_1 = false;
  }
  if ($x_1) {
    $thiz.ff = null;
  }
}
/** @constructor */
function $c_scm_RedBlackTree$TreeIterator() {
  this.iQ = null;
  this.kc = null;
  this.ff = null;
}
$p = $c_scm_RedBlackTree$TreeIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_scm_RedBlackTree$TreeIterator;
/** @constructor */
function $h_scm_RedBlackTree$TreeIterator() {
}
$h_scm_RedBlackTree$TreeIterator.prototype = $p;
$p.n = (function() {
  return (this.ff !== null);
});
$p.f = (function() {
  var x10 = this.ff;
  if ((x10 === null)) {
    throw new $c_ju_NoSuchElementException("next on empty iterator");
  }
  this.ff = $m_scm_RedBlackTree$().nf(x10);
  $p_scm_RedBlackTree$TreeIterator__setNullIfAfterEnd__V(this);
  return $ct_T2__O__O__(new $c_T2(), x10.fe, x10.gV);
});
function $f_s_math_Ordering__lteq__O__O__Z($thiz, x, y) {
  return ($thiz.B(x, y) <= 0);
}
function $f_s_math_Ordering__gteq__O__O__Z($thiz, x, y) {
  return ($thiz.B(x, y) >= 0);
}
function $f_s_math_Ordering__lt__O__O__Z($thiz, x, y) {
  return ($thiz.B(x, y) < 0);
}
function $f_s_math_Ordering__gt__O__O__Z($thiz, x, y) {
  return ($thiz.B(x, y) > 0);
}
function $f_s_math_Ordering__equiv__O__O__Z($thiz, x, y) {
  return ($thiz.B(x, y) === 0);
}
function $f_s_math_Ordering__max__O__O__O($thiz, x, y) {
  return ($thiz.bQ(x, y) ? x : y);
}
function $f_s_math_Ordering__min__O__O__O($thiz, x, y) {
  return ($thiz.bZ(x, y) ? x : y);
}
function $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z($thiz, other) {
  if ((other instanceof $c_s_math_Ordering$Reverse)) {
    var x = other.d3;
    return ((x !== null) && x.m($thiz));
  } else {
    return false;
  }
}
function $f_s_reflect_ClassTag__equals__O__Z($thiz, x) {
  if ($is_s_reflect_ClassTag(x)) {
    var x$2 = $thiz.bB();
    var x$3 = x.bB();
    return ((x$2 === null) ? (x$3 === null) : (x$2 === x$3));
  } else {
    return false;
  }
}
function $p_s_reflect_ClassTag__prettyprint$1__jl_Class__T($thiz, clazz) {
  return (clazz.P.Z ? (("Array[" + $p_s_reflect_ClassTag__prettyprint$1__jl_Class__T($thiz, clazz.P.Q())) + "]") : clazz.P.N);
}
function $is_s_reflect_ClassTag(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.T)));
}
function $isArrayOf_s_reflect_ClassTag(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.T)));
}
/** @constructor */
function $c_sr_ScalaRunTime$$anon$1(x$1) {
  this.me = null;
  this.hN = 0;
  this.md = 0;
  this.me = x$1;
  this.hN = 0;
  this.md = x$1.M();
}
$p = $c_sr_ScalaRunTime$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sr_ScalaRunTime$$anon$1;
/** @constructor */
function $h_sr_ScalaRunTime$$anon$1() {
}
$h_sr_ScalaRunTime$$anon$1.prototype = $p;
$p.n = (function() {
  return (this.hN < this.md);
});
$p.f = (function() {
  var result = this.me.N(this.hN);
  this.hN = ((1 + this.hN) | 0);
  return result;
});
var $d_sr_ScalaRunTime$$anon$1 = new $TypeData().i($c_sr_ScalaRunTime$$anon$1, "scala.runtime.ScalaRunTime$$anon$1", ({
  hl: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sjs_js_WrappedArray$() {
}
$p = $c_sjs_js_WrappedArray$.prototype = new $h_O();
$p.constructor = $c_sjs_js_WrappedArray$;
/** @constructor */
function $h_sjs_js_WrappedArray$() {
}
$h_sjs_js_WrappedArray$.prototype = $p;
$p.X = (function() {
  return $ct_sjs_js_WrappedArray__(new $c_sjs_js_WrappedArray());
});
$p.pl = (function(source) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable($ct_sjs_js_WrappedArray__(new $c_sjs_js_WrappedArray()), source).aS();
});
$p.aM = (function(source) {
  return this.pl(source);
});
$p.cc = (function() {
  return $ct_sjs_js_WrappedArray__(new $c_sjs_js_WrappedArray());
});
var $d_sjs_js_WrappedArray$ = new $TypeData().i($c_sjs_js_WrappedArray$, "scala.scalajs.js.WrappedArray$", ({
  hq: 1,
  ac: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_sjs_js_WrappedArray$;
function $m_sjs_js_WrappedArray$() {
  if ((!$n_sjs_js_WrappedArray$)) {
    $n_sjs_js_WrappedArray$ = new $c_sjs_js_WrappedArray$();
  }
  return $n_sjs_js_WrappedArray$;
}
/** @constructor */
function $c_sjsr_WrappedVarArgs$() {
}
$p = $c_sjsr_WrappedVarArgs$.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs$;
/** @constructor */
function $h_sjsr_WrappedVarArgs$() {
}
$h_sjsr_WrappedVarArgs$.prototype = $p;
$p.pm = (function(source) {
  return this.X().bq(source).aS();
});
$p.X = (function() {
  return new $c_scm_Builder$$anon$1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2$2) => $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), x$1$2$2.fg))), $ct_sjs_js_WrappedArray__sjs_js_Array__(new $c_sjs_js_WrappedArray(), []));
});
$p.aM = (function(source) {
  return this.pm(source);
});
$p.cc = (function() {
  return $ct_sjsr_WrappedVarArgs__(new $c_sjsr_WrappedVarArgs());
});
var $d_sjsr_WrappedVarArgs$ = new $TypeData().i($c_sjsr_WrappedVarArgs$, "scala.scalajs.runtime.WrappedVarArgs$", ({
  hs: 1,
  ac: 1,
  a: 1,
  G: 1,
  U: 1
}));
var $n_sjsr_WrappedVarArgs$;
function $m_sjsr_WrappedVarArgs$() {
  if ((!$n_sjsr_WrappedVarArgs$)) {
    $n_sjsr_WrappedVarArgs$ = new $c_sjsr_WrappedVarArgs$();
  }
  return $n_sjsr_WrappedVarArgs$;
}
/** @constructor */
function $c_s_util_Left(value) {
  this.iS = null;
  this.iS = value;
}
$p = $c_s_util_Left.prototype = new $h_s_util_Either();
$p.constructor = $c_s_util_Left;
/** @constructor */
function $h_s_util_Left() {
}
$h_s_util_Left.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, 877209692, true);
});
$p.m = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_s_util_Left) && $m_sr_BoxesRunTime$().o(this.iS, x$0.iS)));
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 1;
});
$p.O = (function() {
  return "Left";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.iS;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_s_util_Left(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cD)));
}
var $d_s_util_Left = new $TypeData().i($c_s_util_Left, "scala.util.Left", ({
  cD: 1,
  cC: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_Right(value) {
  this.hO = null;
  this.hO = value;
}
$p = $c_s_util_Right.prototype = new $h_s_util_Either();
$p.constructor = $c_s_util_Right;
/** @constructor */
function $h_s_util_Right() {
}
$h_s_util_Right.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, 252890491, true);
});
$p.m = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_s_util_Right) && $m_sr_BoxesRunTime$().o(this.hO, x$0.hO)));
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 1;
});
$p.O = (function() {
  return "Right";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.hO;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_s_util_Right(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cE)));
}
var $d_s_util_Right = new $TypeData().i($c_s_util_Right, "scala.util.Right", ({
  cE: 1,
  cC: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event$Arrive(request) {
  this.hc = null;
  this.hc = request;
}
$p = $c_Lfairweir_sim_Simulation$Event$Arrive.prototype = new $h_Lfairweir_sim_Simulation$Event();
$p.constructor = $c_Lfairweir_sim_Simulation$Event$Arrive;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event$Arrive() {
}
$h_Lfairweir_sim_Simulation$Event$Arrive.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, (-2136892155), true);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Simulation$Event$Arrive)) {
    var x = this.hc;
    var x$2 = x$0.hc;
    return ((x === null) ? (x$2 === null) : x.m(x$2));
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 1;
});
$p.O = (function() {
  return "Arrive";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.hc;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_sim_Simulation$Event$Arrive(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bj)));
}
var $d_Lfairweir_sim_Simulation$Event$Arrive = new $TypeData().i($c_Lfairweir_sim_Simulation$Event$Arrive, "fairweir.sim.Simulation$Event$Arrive", ({
  bj: 1,
  aG: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event$Call(request, attempt) {
  this.gH = null;
  this.gG = 0;
  this.gH = request;
  this.gG = attempt;
}
$p = $c_Lfairweir_sim_Simulation$Event$Call.prototype = new $h_Lfairweir_sim_Simulation$Event();
$p.constructor = $c_Lfairweir_sim_Simulation$Event$Call;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event$Call() {
}
$h_Lfairweir_sim_Simulation$Event$Call.prototype = $p;
$p.p = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().e(acc, 2092670);
  acc = $m_sr_Statics$().e(acc, $m_sr_Statics$().u(this.gH));
  acc = $m_sr_Statics$().e(acc, this.gG);
  return $m_sr_Statics$().L(acc, 2);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Simulation$Event$Call)) {
    if ((this.gG === x$0.gG)) {
      var x = this.gH;
      var x$2 = x$0.gH;
      return ((x === null) ? (x$2 === null) : x.m(x$2));
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "Call";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.gH;
  }
  if ((n === 1)) {
    return this.gG;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_sim_Simulation$Event$Call(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bk)));
}
var $d_Lfairweir_sim_Simulation$Event$Call = new $TypeData().i($c_Lfairweir_sim_Simulation$Event$Call, "fairweir.sim.Simulation$Event$Call", ({
  bk: 1,
  aG: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event$Finish(request) {
  this.hd = null;
  this.hd = request;
}
$p = $c_Lfairweir_sim_Simulation$Event$Finish.prototype = new $h_Lfairweir_sim_Simulation$Event();
$p.constructor = $c_Lfairweir_sim_Simulation$Event$Finish;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event$Finish() {
}
$h_Lfairweir_sim_Simulation$Event$Finish.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, (-735214652), true);
});
$p.m = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lfairweir_sim_Simulation$Event$Finish)) {
    var x = this.hd;
    var x$2 = x$0.hd;
    return ((x === null) ? (x$2 === null) : x.m(x$2));
  } else {
    return false;
  }
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 1;
});
$p.O = (function() {
  return "Finish";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.hd;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
function $isArrayOf_Lfairweir_sim_Simulation$Event$Finish(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bl)));
}
var $d_Lfairweir_sim_Simulation$Event$Finish = new $TypeData().i($c_Lfairweir_sim_Simulation$Event$Finish, "fairweir.sim.Simulation$Event$Finish", ({
  bl: 1,
  aG: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1
}));
function $ct_jl_ArrayIndexOutOfBoundsException__T__($thiz, s) {
  $ct_jl_Throwable__T__Z__Z__($thiz, s, true, true);
  return $thiz;
}
function $ct_jl_ArrayIndexOutOfBoundsException__($thiz) {
  $ct_jl_Throwable__T__Z__Z__($thiz, null, true, true);
  return $thiz;
}
class $c_jl_ArrayIndexOutOfBoundsException extends $c_jl_IndexOutOfBoundsException {
}
var $d_jl_ArrayIndexOutOfBoundsException = new $TypeData().i($c_jl_ArrayIndexOutOfBoundsException, "java.lang.ArrayIndexOutOfBoundsException", ({
  d0: 1,
  br: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $f_jl_Double__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Double__hashCode__I($thiz) {
  var valueInt = ($thiz | 0);
  if (((valueInt === $thiz) && ((1.0 / $thiz) !== (-Infinity)))) {
    return valueInt;
  } else if (($thiz !== $thiz)) {
    return 2146959360;
  } else {
    var fpBitsDataView = $fpBitsDataView;
    fpBitsDataView.setFloat64(0, $thiz, true);
    return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
  }
}
function $f_jl_Double__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Double__compareTo__O__I($thiz, o) {
  return $m_jl_Double$().ko($thiz, o);
}
function $isArrayOf_jl_Double(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bq)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  bq: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1,
  au: 1
}), ((x) => ((typeof x) === "number")));
function $f_jl_Float__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Float__hashCode__I($thiz) {
  var value = $thiz;
  var valueInt = (value | 0);
  if (((valueInt === value) && ((1.0 / value) !== (-Infinity)))) {
    return valueInt;
  } else if ((value !== value)) {
    return 2146959360;
  } else {
    var fpBitsDataView = $fpBitsDataView;
    fpBitsDataView.setFloat64(0, value, true);
    return ((fpBitsDataView.getInt32(0, true) | 0) ^ (fpBitsDataView.getInt32(4, true) | 0));
  }
}
function $f_jl_Float__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Float__compareTo__O__I($thiz, o) {
  return $m_jl_Double$().ko($thiz, o);
}
var $d_jl_Float = new $TypeData().i(0, "java.lang.Float", ({
  d9: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1,
  au: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Integer__compareTo__O__I($thiz, o) {
  return (((($thiz > o) | 0) - (($thiz < o) | 0)) | 0);
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  db: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1,
  au: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__equals__O__Z($thiz, $thizhi, that) {
  if ((that instanceof $Long)) {
    var $x_1 = that;
    var this$1_$_lo = $x_1.l;
    var this$1_$_hi = $x_1.h;
    return ((($thiz ^ this$1_$_lo) | ($thizhi ^ this$1_$_hi)) === 0);
  } else {
    return false;
  }
}
function $f_jl_Long__hashCode__I($thiz, $thizhi) {
  return ($thiz ^ $thizhi);
}
function $f_jl_Long__toString__T($thiz, $thizhi) {
  return $m_RTLong$().kZ($thiz, $thizhi);
}
function $f_jl_Long__compareTo__O__I($thiz, $thizhi, o) {
  var $x_1 = o;
  var this$1_$_lo = $x_1.l;
  var this$1_$_hi = $x_1.h;
  return (($thizhi === this$1_$_hi) ? ((((($thiz >>> 0) > (this$1_$_lo >>> 0)) | 0) - ((($thiz >>> 0) < (this$1_$_lo >>> 0)) | 0)) | 0) : (((($thizhi > this$1_$_hi) | 0) - (($thizhi < this$1_$_hi) | 0)) | 0));
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bs)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  bs: 1,
  al: 1,
  a: 1,
  a5: 1,
  a6: 1,
  au: 1
}), ((x) => (x instanceof $Long)));
class $c_jl_NumberFormatException extends $c_jl_IllegalArgumentException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__Z__Z__(this, s, true, true);
  }
}
var $d_jl_NumberFormatException = new $TypeData().i($c_jl_NumberFormatException, "java.lang.NumberFormatException", ({
  df: 1,
  aP: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
function $f_T__codePointAt__I__I($thiz, index) {
  return ($thiz.codePointAt(index) | 0);
}
function $f_T__hashCode__I($thiz) {
  var n = $thiz.length;
  var h = 0;
  var i = 0;
  while ((i !== n)) {
    h = (((((h << 5) - h) | 0) + $thiz.charCodeAt(i)) | 0);
    i = ((1 + i) | 0);
  }
  return h;
}
function $f_T__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_T__compareTo__T__I($thiz, anotherString) {
  var thisLength = $thiz.length;
  var strLength = anotherString.length;
  var minLength = ((thisLength < strLength) ? thisLength : strLength);
  var i = 0;
  while ((i !== minLength)) {
    var cmp = (($thiz.charCodeAt(i) - anotherString.charCodeAt(i)) | 0);
    if ((cmp !== 0)) {
      return cmp;
    }
    i = ((1 + i) | 0);
  }
  return ((thisLength - strLength) | 0);
}
function $f_T__repeat__I__T($thiz, count) {
  if ((count < 0)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  return $thiz.repeat(count);
}
function $f_T__split__T__I__AT($thiz, regex, limit) {
  return $m_ju_regex_PatternCompiler$().oK(regex, 0).pz($thiz, limit);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
function $f_T__compareTo__O__I($thiz, o) {
  return $f_T__compareTo__T__I($thiz, o);
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  di: 1,
  a: 1,
  a5: 1,
  aO: 1,
  a6: 1,
  au: 1
}), ((x) => ((typeof x) === "string")));
class $c_ju_regex_PatternSyntaxException extends $c_jl_IllegalArgumentException {
  constructor(desc, regex, index) {
    super();
    this.lk = null;
    this.lm = null;
    this.ll = 0;
    this.lk = desc;
    this.lm = regex;
    this.ll = index;
    $ct_jl_Throwable__T__Z__Z__(this, null, true, true);
  }
  jf() {
    var idx = this.ll;
    var re = this.lm;
    var indexHint = ((idx < 0) ? "" : (" near index " + idx));
    var base = (((this.lk + indexHint) + "\n") + re);
    return ((((idx >= 0) && (re !== null)) && (idx < re.length)) ? (((base + "\n") + $f_T__repeat__I__T(" ", idx)) + "^") : base);
  }
}
var $d_ju_regex_PatternSyntaxException = new $TypeData().i($c_ju_regex_PatternSyntaxException, "java.util.regex.PatternSyntaxException", ({
  dH: 1,
  aP: 1,
  Z: 1,
  Y: 1,
  N: 1,
  a: 1
}));
/** @constructor */
function $c_s_None$() {
}
$p = $c_s_None$.prototype = new $h_s_Option();
$p.constructor = $c_s_None$;
/** @constructor */
function $h_s_None$() {
}
$h_s_None$.prototype = $p;
$p.p = (function() {
  return 2433880;
});
$p.t = (function() {
  return "None";
});
$p.M = (function() {
  return 0;
});
$p.O = (function() {
  return "None";
});
$p.N = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.po = (function() {
  throw new $c_ju_NoSuchElementException("None.get");
});
$p.a4 = (function() {
  this.po();
});
var $d_s_None$ = new $TypeData().i($c_s_None$, "scala.None$", ({
  dR: 1,
  bu: 1,
  b: 1,
  c: 1,
  q: 1,
  a: 1
}));
var $n_s_None$;
function $m_s_None$() {
  if ((!$n_s_None$)) {
    $n_s_None$ = new $c_s_None$();
  }
  return $n_s_None$;
}
/** @constructor */
function $c_s_Some(value) {
  this.cq = null;
  this.cq = value;
}
$p = $c_s_Some.prototype = new $h_s_Option();
$p.constructor = $c_s_Some;
/** @constructor */
function $h_s_Some() {
}
$h_s_Some.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().eP(this, 1323286827, true);
});
$p.m = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_s_Some) && $m_sr_BoxesRunTime$().o(this.cq, x$0.cq)));
});
$p.t = (function() {
  return $m_sr_ScalaRunTime$().aW(this);
});
$p.M = (function() {
  return 1;
});
$p.O = (function() {
  return "Some";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.cq;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.a4 = (function() {
  return this.cq;
});
function $isArrayOf_s_Some(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bw)));
}
var $d_s_Some = new $TypeData().i($c_s_Some, "scala.Some", ({
  bw: 1,
  bu: 1,
  b: 1,
  c: 1,
  q: 1,
  a: 1
}));
/** @constructor */
function $c_sc_AbstractIterable() {
}
$p = $c_sc_AbstractIterable.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterable;
/** @constructor */
function $h_sc_AbstractIterable() {
}
$h_sc_AbstractIterable.prototype = $p;
$p.q = (function() {
  return (-1);
});
$p.aX = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.ib = (function(p) {
  return $f_sc_IterableOnceOps__forall__F1__Z(this, p);
});
$p.dQ = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.ec = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.g = (function() {
  return $f_sc_IterableOnceOps__isEmpty__Z(this);
});
$p.an = (function() {
  return $f_sc_IterableOnceOps__size__I(this);
});
$p.bb = (function(dest, start, n) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, dest, start, n);
});
$p.e9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.d7 = (function() {
  return $f_sc_IterableOnceOps__reversed__sc_Iterable(this);
});
$p.w = (function() {
  return this.d().f();
});
$p.kW = (function(otherSize) {
  return $f_sc_IterableOps__sizeCompare__I__I(this, otherSize);
});
$p.gk = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.gq = (function() {
  return this.aN().X();
});
$p.aN = (function() {
  return $m_sc_Iterable$();
});
$p.bX = (function() {
  return this.bd();
});
$p.bd = (function() {
  return "Iterable";
});
$p.t = (function() {
  return $f_sc_Iterable__toString__T(this);
});
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator(xs) {
  this.iv = null;
  this.ei = 0;
  this.hk = 0;
  this.iv = xs;
  this.ei = 0;
  this.hk = $m_jl_reflect_Array$().R(this.iv);
}
$p = $c_sc_ArrayOps$ArrayIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator() {
}
$h_sc_ArrayOps$ArrayIterator.prototype = $p;
$p.q = (function() {
  return ((this.hk - this.ei) | 0);
});
$p.n = (function() {
  return (this.ei < this.hk);
});
$p.f = (function() {
  if ((this.ei >= $m_jl_reflect_Array$().R(this.iv))) {
    $m_sc_Iterator$().C.f();
  }
  var r = $m_sr_ScalaRunTime$().aR(this.iv, this.ei);
  this.ei = ((1 + this.ei) | 0);
  return r;
});
$p.eL = (function(n) {
  if ((n > 0)) {
    var newPos = ((this.ei + n) | 0);
    if ((newPos < 0)) {
      var $x_1 = this.hk;
    } else {
      var a = this.hk;
      var $x_1 = ((a < newPos) ? a : newPos);
    }
    this.ei = $x_1;
  }
  return this;
});
var $d_sc_ArrayOps$ArrayIterator = new $TypeData().i($c_sc_ArrayOps$ArrayIterator, "scala.collection.ArrayOps$ArrayIterator", ({
  e2: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
function $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__($thiz, self) {
  $thiz.jD = self;
  $thiz.ej = 0;
  $thiz.bE = self.k();
  return $thiz;
}
function $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I($thiz, value) {
  return ((value < 0) ? 0 : ((value > $thiz.bE) ? $thiz.bE : value));
}
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator() {
  this.jD = null;
  this.ej = 0;
  this.bE = 0;
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.q = (function() {
  return this.bE;
});
$p.n = (function() {
  return (this.bE > 0);
});
$p.f = (function() {
  if ((this.bE > 0)) {
    var r = this.jD.s(this.ej);
    this.ej = ((1 + this.ej) | 0);
    this.bE = ((this.bE - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().C.f();
  }
});
$p.eL = (function(n) {
  if ((n > 0)) {
    this.ej = ((this.ej + n) | 0);
    var b = ((this.bE - n) | 0);
    this.bE = ((b < 0) ? 0 : b);
  }
  return this;
});
$p.h3 = (function(from, until) {
  var formatFrom = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, from);
  var formatUntil = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, until);
  var b = ((formatUntil - formatFrom) | 0);
  this.bE = ((b < 0) ? 0 : b);
  this.ej = ((this.ej + formatFrom) | 0);
  return this;
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  bB: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
function $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__($thiz, self) {
  $thiz.jE = self;
  $thiz.bF = self.k();
  $thiz.fN = (($thiz.bF - 1) | 0);
  return $thiz;
}
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator() {
  this.jE = null;
  this.bF = 0;
  this.fN = 0;
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewReverseIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewReverseIterator.prototype = $p;
$p.n = (function() {
  return (this.bF > 0);
});
$p.f = (function() {
  if ((this.bF > 0)) {
    var r = this.jE.s(this.fN);
    this.fN = ((this.fN - 1) | 0);
    this.bF = ((this.bF - 1) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().C.f();
  }
});
$p.h3 = (function(from, until) {
  if ((this.bF > 0)) {
    if ((this.bF <= from)) {
      this.bF = 0;
    } else if ((from <= 0)) {
      if (((until >= 0) && (until < this.bF))) {
        this.bF = until;
      }
    } else {
      this.fN = ((this.fN - from) | 0);
      if (((until >= 0) && (until < this.bF))) {
        if ((until <= from)) {
          this.bF = 0;
        } else {
          this.bF = ((until - from) | 0);
        }
      } else {
        this.bF = ((this.bF - from) | 0);
      }
    }
  }
  return this;
});
var $d_sc_IndexedSeqView$IndexedSeqViewReverseIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewReverseIterator, "scala.collection.IndexedSeqView$IndexedSeqViewReverseIterator", ({
  bC: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$21() {
  this.hG = null;
  $ct_scm_ImmutableBuilder__sc_IterableOnce__(this, $m_sc_Iterator$().C);
}
$p = $c_sc_Iterator$$anon$21.prototype = new $h_scm_ImmutableBuilder();
$p.constructor = $c_sc_Iterator$$anon$21;
/** @constructor */
function $h_sc_Iterator$$anon$21() {
}
$h_sc_Iterator$$anon$21.prototype = $p;
$p.ol = (function(elem) {
  this.hG = this.hG.eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => new $c_sc_Iterator$$anon$20(elem))));
  return this;
});
$p.aa = (function(elem) {
  return this.ol(elem);
});
var $d_sc_Iterator$$anon$21 = new $TypeData().i($c_sc_Iterator$$anon$21, "scala.collection.Iterator$$anon$21", ({
  eh: 1,
  fO: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1
}));
function $f_sc_MapOps__getOrElse__O__F0__O($thiz, key, default$1) {
  var x5 = $thiz.cl(key);
  if ((x5 instanceof $c_s_Some)) {
    return x5.cq;
  }
  if (($m_s_None$() === x5)) {
    return default$1.b6();
  }
  throw new $c_s_MatchError(x5);
}
function $f_sc_MapOps__apply__O__O($thiz, key) {
  var x8 = $thiz.cl(key);
  if (($m_s_None$() === x8)) {
    return $thiz.mE(key);
  }
  if ((x8 instanceof $c_s_Some)) {
    return x8.cq;
  }
  throw new $c_s_MatchError(x8);
}
function $f_sc_MapOps__foreachEntry__F2__V($thiz, f) {
  var it = $thiz.d();
  while (it.n()) {
    var next = it.f();
    f.ah(next.J(), next.D());
  }
}
function $f_sc_MapOps__default__O__O($thiz, key) {
  throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
}
function $f_sc_MapOps__contains__O__Z($thiz, key) {
  return (!$thiz.cl(key).g());
}
function $f_sc_MapOps__map__F1__sc_IterableOps($thiz, f) {
  return $thiz.gp().aM($ct_sc_View$Map__sc_IterableOps__F1__(new $c_sc_View$Map(), $thiz, f));
}
function $f_sc_MapOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, sb, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(new $c_sc_Iterator$$anon$9(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    var k = x$1$2.J();
    var v = x$1$2.D();
    return ((String(k) + " -> ") + String(v));
  })), $thiz.d()), sb, start, sep, end);
}
function $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O($thiz, suffix) {
  var b = $thiz.d5().X();
  b.bq($thiz);
  b.bq(suffix);
  return b.aS();
}
function $p_sci_ArraySeq$__emptyImpl__sci_ArraySeq$ofRef($thiz) {
  if ((!$thiz.lM)) {
    $thiz.lL = new $c_sci_ArraySeq$ofRef(new ($d_sr_Nothing$.r().C)(0));
    $thiz.lM = true;
  }
  return $thiz.lL;
}
/** @constructor */
function $c_sci_ArraySeq$() {
  this.jN = null;
  this.lL = null;
  this.lM = false;
  $n_sci_ArraySeq$ = this;
  this.jN = new $c_sc_ClassTagSeqFactory$AnySeqDelegate(this);
}
$p = $c_sci_ArraySeq$.prototype = new $h_O();
$p.constructor = $c_sci_ArraySeq$;
/** @constructor */
function $h_sci_ArraySeq$() {
}
$h_sci_ArraySeq$.prototype = $p;
$p.pd = (function(it, tag) {
  return ((it instanceof $c_sci_ArraySeq) ? it : this.gv($m_s_Array$().mT(it, tag)));
});
$p.ji = (function(evidence$1) {
  return new $c_scm_Builder$$anon$1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((b$2) => this.gv($f_sc_IterableOnceOps__toArray__s_reflect_ClassTag__O(b$2, evidence$1)))), ($m_scm_ArrayBuffer$(), new $c_scm_ArrayBuffer$$anon$1()));
});
$p.gv = (function(x) {
  if ((x === null)) {
    return null;
  }
  if ((x instanceof $ac_O)) {
    return new $c_sci_ArraySeq$ofRef(x);
  }
  if ((x instanceof $ac_I)) {
    return new $c_sci_ArraySeq$ofInt(x);
  }
  if ((x instanceof $ac_D)) {
    return new $c_sci_ArraySeq$ofDouble(x);
  }
  if ((x instanceof $ac_J)) {
    return new $c_sci_ArraySeq$ofLong(x);
  }
  if ((x instanceof $ac_F)) {
    return new $c_sci_ArraySeq$ofFloat(x);
  }
  if ((x instanceof $ac_C)) {
    return new $c_sci_ArraySeq$ofChar(x);
  }
  if ((x instanceof $ac_B)) {
    return new $c_sci_ArraySeq$ofByte(x);
  }
  if ((x instanceof $ac_S)) {
    return new $c_sci_ArraySeq$ofShort(x);
  }
  if ((x instanceof $ac_Z)) {
    return new $c_sci_ArraySeq$ofBoolean(x);
  }
  if ($isArrayOf_jl_Void(x, 1)) {
    return new $c_sci_ArraySeq$ofUnit(x);
  }
  throw new $c_s_MatchError(x);
});
$p.mG = (function(evidence$1) {
  return $p_sci_ArraySeq$__emptyImpl__sci_ArraySeq$ofRef(this);
});
$p.mS = (function(it, evidence$1) {
  return this.pd(it, evidence$1);
});
var $d_sci_ArraySeq$ = new $TypeData().i($c_sci_ArraySeq$, "scala.collection.immutable.ArraySeq$", ({
  eF: 1,
  a: 1,
  bA: 1,
  by: 1,
  bz: 1,
  bH: 1
}));
var $n_sci_ArraySeq$;
function $m_sci_ArraySeq$() {
  if ((!$n_sci_ArraySeq$)) {
    $n_sci_ArraySeq$ = new $c_sci_ArraySeq$();
  }
  return $n_sci_ArraySeq$;
}
/** @constructor */
function $c_sci_HashMapBuilder$$anon$1(hm$1, outer) {
  this.c6 = 0;
  this.gN = 0;
  this.em = null;
  this.cr = 0;
  this.e2 = null;
  this.gO = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_ChampBaseIterator__sci_Node__(this, hm$1.b8);
  while (this.n()) {
    var originalHash = this.em.eN(this.c6);
    outer.h5(outer.e3, this.em.cz(this.c6), this.em.cm(this.c6), originalHash, $m_sc_Hashing$().cA(originalHash), 0);
    this.c6 = ((1 + this.c6) | 0);
  }
}
$p = $c_sci_HashMapBuilder$$anon$1.prototype = new $h_sci_ChampBaseIterator();
$p.constructor = $c_sci_HashMapBuilder$$anon$1;
/** @constructor */
function $h_sci_HashMapBuilder$$anon$1() {
}
$h_sci_HashMapBuilder$$anon$1.prototype = $p;
$p.f = (function() {
  return $m_sc_Iterator$().C.f();
});
var $d_sci_HashMapBuilder$$anon$1 = new $TypeData().i($c_sci_HashMapBuilder$$anon$1, "scala.collection.immutable.HashMapBuilder$$anon$1", ({
  eJ: 1,
  aW: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $is_sci_Iterable(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.u)));
}
function $isArrayOf_sci_Iterable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.u)));
}
/** @constructor */
function $c_sci_Map$Map2$$anon$1(outer) {
  this.eo = 0;
  this.fU = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map2$Map2Iterator__sci_Map$Map2__(this, outer);
}
$p = $c_sci_Map$Map2$$anon$1.prototype = new $h_sci_Map$Map2$Map2Iterator();
$p.constructor = $c_sci_Map$Map2$$anon$1;
/** @constructor */
function $h_sci_Map$Map2$$anon$1() {
}
$h_sci_Map$Map2$$anon$1.prototype = $p;
$p.cU = (function(k, v) {
  return $ct_T2__O__O__(new $c_T2(), k, v);
});
var $d_sci_Map$Map2$$anon$1 = new $TypeData().i($c_sci_Map$Map2$$anon$1, "scala.collection.immutable.Map$Map2$$anon$1", ({
  eY: 1,
  bZ: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_Map$Map2$$anon$3(outer) {
  this.eo = 0;
  this.fU = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map2$Map2Iterator__sci_Map$Map2__(this, outer);
}
$p = $c_sci_Map$Map2$$anon$3.prototype = new $h_sci_Map$Map2$Map2Iterator();
$p.constructor = $c_sci_Map$Map2$$anon$3;
/** @constructor */
function $h_sci_Map$Map2$$anon$3() {
}
$h_sci_Map$Map2$$anon$3.prototype = $p;
$p.cU = (function(k, v) {
  return v;
});
var $d_sci_Map$Map2$$anon$3 = new $TypeData().i($c_sci_Map$Map2$$anon$3, "scala.collection.immutable.Map$Map2$$anon$3", ({
  eZ: 1,
  bZ: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_Map$Map3$$anon$4(outer) {
  this.eq = 0;
  this.ep = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map3$Map3Iterator__sci_Map$Map3__(this, outer);
}
$p = $c_sci_Map$Map3$$anon$4.prototype = new $h_sci_Map$Map3$Map3Iterator();
$p.constructor = $c_sci_Map$Map3$$anon$4;
/** @constructor */
function $h_sci_Map$Map3$$anon$4() {
}
$h_sci_Map$Map3$$anon$4.prototype = $p;
$p.cU = (function(k, v) {
  return $ct_T2__O__O__(new $c_T2(), k, v);
});
var $d_sci_Map$Map3$$anon$4 = new $TypeData().i($c_sci_Map$Map3$$anon$4, "scala.collection.immutable.Map$Map3$$anon$4", ({
  f0: 1,
  c1: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_Map$Map3$$anon$6(outer) {
  this.eq = 0;
  this.ep = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map3$Map3Iterator__sci_Map$Map3__(this, outer);
}
$p = $c_sci_Map$Map3$$anon$6.prototype = new $h_sci_Map$Map3$Map3Iterator();
$p.constructor = $c_sci_Map$Map3$$anon$6;
/** @constructor */
function $h_sci_Map$Map3$$anon$6() {
}
$h_sci_Map$Map3$$anon$6.prototype = $p;
$p.cU = (function(k, v) {
  return v;
});
var $d_sci_Map$Map3$$anon$6 = new $TypeData().i($c_sci_Map$Map3$$anon$6, "scala.collection.immutable.Map$Map3$$anon$6", ({
  f1: 1,
  c1: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_Map$Map4$$anon$7(outer) {
  this.er = 0;
  this.dJ = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map4$Map4Iterator__sci_Map$Map4__(this, outer);
}
$p = $c_sci_Map$Map4$$anon$7.prototype = new $h_sci_Map$Map4$Map4Iterator();
$p.constructor = $c_sci_Map$Map4$$anon$7;
/** @constructor */
function $h_sci_Map$Map4$$anon$7() {
}
$h_sci_Map$Map4$$anon$7.prototype = $p;
$p.cU = (function(k, v) {
  return $ct_T2__O__O__(new $c_T2(), k, v);
});
var $d_sci_Map$Map4$$anon$7 = new $TypeData().i($c_sci_Map$Map4$$anon$7, "scala.collection.immutable.Map$Map4$$anon$7", ({
  f2: 1,
  c3: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_Map$Map4$$anon$9(outer) {
  this.er = 0;
  this.dJ = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_sci_Map$Map4$Map4Iterator__sci_Map$Map4__(this, outer);
}
$p = $c_sci_Map$Map4$$anon$9.prototype = new $h_sci_Map$Map4$Map4Iterator();
$p.constructor = $c_sci_Map$Map4$$anon$9;
/** @constructor */
function $h_sci_Map$Map4$$anon$9() {
}
$h_sci_Map$Map4$$anon$9.prototype = $p;
$p.cU = (function(k, v) {
  return v;
});
var $d_sci_Map$Map4$$anon$9 = new $TypeData().i($c_sci_Map$Map4$$anon$9, "scala.collection.immutable.Map$Map4$$anon$9", ({
  f3: 1,
  c3: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_MapKeyValueTupleHashIterator(rootNode) {
  this.f2 = 0;
  this.iI = null;
  this.cZ = 0;
  this.ht = null;
  this.hu = null;
  this.jQ = 0;
  this.lP = null;
  $ct_sci_ChampBaseReverseIterator__sci_Node__(this, rootNode);
  this.jQ = 0;
}
$p = $c_sci_MapKeyValueTupleHashIterator.prototype = new $h_sci_ChampBaseReverseIterator();
$p.constructor = $c_sci_MapKeyValueTupleHashIterator;
/** @constructor */
function $h_sci_MapKeyValueTupleHashIterator() {
}
$h_sci_MapKeyValueTupleHashIterator.prototype = $p;
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().ns(this.jQ, $m_sr_Statics$().u(this.lP), (-889275714));
});
$p.pO = (function() {
  if ((!this.n())) {
    $m_sc_Iterator$().C.f();
  }
  this.jQ = this.iI.eN(this.f2);
  this.lP = this.iI.cm(this.f2);
  this.f2 = ((this.f2 - 1) | 0);
  return this;
});
$p.f = (function() {
  return this.pO();
});
var $d_sci_MapKeyValueTupleHashIterator = new $TypeData().i($c_sci_MapKeyValueTupleHashIterator, "scala.collection.immutable.MapKeyValueTupleHashIterator", ({
  f6: 1,
  eG: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_MapKeyValueTupleIterator(rootNode) {
  this.c6 = 0;
  this.gN = 0;
  this.em = null;
  this.cr = 0;
  this.e2 = null;
  this.gO = null;
  $ct_sci_ChampBaseIterator__sci_Node__(this, rootNode);
}
$p = $c_sci_MapKeyValueTupleIterator.prototype = new $h_sci_ChampBaseIterator();
$p.constructor = $c_sci_MapKeyValueTupleIterator;
/** @constructor */
function $h_sci_MapKeyValueTupleIterator() {
}
$h_sci_MapKeyValueTupleIterator.prototype = $p;
$p.pN = (function() {
  if ((!this.n())) {
    $m_sc_Iterator$().C.f();
  }
  var payload = this.em.kA(this.c6);
  this.c6 = ((1 + this.c6) | 0);
  return payload;
});
$p.f = (function() {
  return this.pN();
});
var $d_sci_MapKeyValueTupleIterator = new $TypeData().i($c_sci_MapKeyValueTupleIterator, "scala.collection.immutable.MapKeyValueTupleIterator", ({
  f7: 1,
  aW: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_sci_MapValueIterator(rootNode) {
  this.c6 = 0;
  this.gN = 0;
  this.em = null;
  this.cr = 0;
  this.e2 = null;
  this.gO = null;
  $ct_sci_ChampBaseIterator__sci_Node__(this, rootNode);
}
$p = $c_sci_MapValueIterator.prototype = new $h_sci_ChampBaseIterator();
$p.constructor = $c_sci_MapValueIterator;
/** @constructor */
function $h_sci_MapValueIterator() {
}
$h_sci_MapValueIterator.prototype = $p;
$p.f = (function() {
  if ((!this.n())) {
    $m_sc_Iterator$().C.f();
  }
  var value = this.em.cm(this.c6);
  this.c6 = ((1 + this.c6) | 0);
  return value;
});
var $d_sci_MapValueIterator = new $TypeData().i($c_sci_MapValueIterator, "scala.collection.immutable.MapValueIterator", ({
  f9: 1,
  aW: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
function $p_sci_NewVectorIterator__advanceSlice__V($thiz) {
  if (($thiz.cI <= $thiz.bi)) {
    $m_sc_Iterator$().C.f();
  }
  $thiz.f5 = ((1 + $thiz.f5) | 0);
  var slice = $thiz.jS.dT($thiz.f5);
  while ((slice.a.length === 0)) {
    $thiz.f5 = ((1 + $thiz.f5) | 0);
    slice = $thiz.jS.dT($thiz.f5);
  }
  $thiz.hx = $thiz.fX;
  var count = $thiz.lR;
  var idx = $thiz.f5;
  var c = (((count + ((count >>> 31) | 0)) | 0) >> 1);
  var a = ((idx - c) | 0);
  var sign = (a >> 31);
  $thiz.f4 = ((((1 + c) | 0) - (((a ^ sign) - sign) | 0)) | 0);
  var x46 = $thiz.f4;
  switch (x46) {
    case 1: {
      $thiz.bK = slice;
      break;
    }
    case 2: {
      $thiz.bL = slice;
      break;
    }
    case 3: {
      $thiz.cw = slice;
      break;
    }
    case 4: {
      $thiz.dK = slice;
      break;
    }
    case 5: {
      $thiz.fW = slice;
      break;
    }
    case 6: {
      $thiz.jR = slice;
      break;
    }
    default: {
      throw new $c_s_MatchError(x46);
    }
  }
  $thiz.fX = (($thiz.hx + Math.imul(slice.a.length, (1 << Math.imul(5, (($thiz.f4 - 1) | 0))))) | 0);
  if (($thiz.fX > $thiz.eu)) {
    $thiz.fX = $thiz.eu;
  }
  if (($thiz.f4 > 1)) {
    $thiz.gS = (((1 << Math.imul(5, $thiz.f4)) - 1) | 0);
  }
}
function $p_sci_NewVectorIterator__advance__V($thiz) {
  var pos = (((($thiz.bi - $thiz.cI) | 0) + $thiz.eu) | 0);
  if ((pos === $thiz.fX)) {
    $p_sci_NewVectorIterator__advanceSlice__V($thiz);
  }
  if (($thiz.f4 > 1)) {
    var io = ((pos - $thiz.hx) | 0);
    $p_sci_NewVectorIterator__advanceA__I__I__V($thiz, io, ($thiz.gS ^ io));
    $thiz.gS = io;
  }
  $thiz.cI = (($thiz.cI - $thiz.bi) | 0);
  var a = $thiz.bK.a.length;
  var b = $thiz.cI;
  $thiz.et = ((a < b) ? a : b);
  $thiz.bi = 0;
}
function $p_sci_NewVectorIterator__advanceA__I__I__V($thiz, io, xor) {
  if ((xor < 1024)) {
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 32768)) {
    $thiz.bL = $thiz.cw.a[(31 & ((io >>> 10) | 0))];
    $thiz.bK = $thiz.bL.a[0];
  } else if ((xor < 1048576)) {
    $thiz.cw = $thiz.dK.a[(31 & ((io >>> 15) | 0))];
    $thiz.bL = $thiz.cw.a[0];
    $thiz.bK = $thiz.bL.a[0];
  } else if ((xor < 33554432)) {
    $thiz.dK = $thiz.fW.a[(31 & ((io >>> 20) | 0))];
    $thiz.cw = $thiz.dK.a[0];
    $thiz.bL = $thiz.cw.a[0];
    $thiz.bK = $thiz.bL.a[0];
  } else {
    $thiz.fW = $thiz.jR.a[((io >>> 25) | 0)];
    $thiz.dK = $thiz.fW.a[0];
    $thiz.cw = $thiz.dK.a[0];
    $thiz.bL = $thiz.cw.a[0];
    $thiz.bK = $thiz.bL.a[0];
  }
}
function $p_sci_NewVectorIterator__setA__I__I__V($thiz, io, xor) {
  if ((xor < 1024)) {
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 32768)) {
    $thiz.bL = $thiz.cw.a[(31 & ((io >>> 10) | 0))];
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 1048576)) {
    $thiz.cw = $thiz.dK.a[(31 & ((io >>> 15) | 0))];
    $thiz.bL = $thiz.cw.a[(31 & ((io >>> 10) | 0))];
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 33554432)) {
    $thiz.dK = $thiz.fW.a[(31 & ((io >>> 20) | 0))];
    $thiz.cw = $thiz.dK.a[(31 & ((io >>> 15) | 0))];
    $thiz.bL = $thiz.cw.a[(31 & ((io >>> 10) | 0))];
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  } else {
    $thiz.fW = $thiz.jR.a[((io >>> 25) | 0)];
    $thiz.dK = $thiz.fW.a[(31 & ((io >>> 20) | 0))];
    $thiz.cw = $thiz.dK.a[(31 & ((io >>> 15) | 0))];
    $thiz.bL = $thiz.cw.a[(31 & ((io >>> 10) | 0))];
    $thiz.bK = $thiz.bL.a[(31 & ((io >>> 5) | 0))];
  }
}
/** @constructor */
function $c_sci_NewVectorIterator(v, totalLength, sliceCount) {
  this.jS = null;
  this.eu = 0;
  this.lR = 0;
  this.bK = null;
  this.bL = null;
  this.cw = null;
  this.dK = null;
  this.fW = null;
  this.jR = null;
  this.et = 0;
  this.bi = 0;
  this.gS = 0;
  this.cI = 0;
  this.f5 = 0;
  this.f4 = 0;
  this.hx = 0;
  this.fX = 0;
  this.jS = v;
  this.eu = totalLength;
  this.lR = sliceCount;
  this.bK = v.c;
  this.et = this.bK.a.length;
  this.bi = 0;
  this.gS = 0;
  this.cI = this.eu;
  this.f5 = 0;
  this.f4 = 1;
  this.hx = 0;
  this.fX = this.et;
}
$p = $c_sci_NewVectorIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_NewVectorIterator;
/** @constructor */
function $h_sci_NewVectorIterator() {
}
$h_sci_NewVectorIterator.prototype = $p;
$p.q = (function() {
  return ((this.cI - this.bi) | 0);
});
$p.n = (function() {
  return (this.cI > this.bi);
});
$p.f = (function() {
  if ((this.bi === this.et)) {
    $p_sci_NewVectorIterator__advance__V(this);
  }
  var r = this.bK.a[this.bi];
  this.bi = ((1 + this.bi) | 0);
  return r;
});
$p.eL = (function(n) {
  if ((n > 0)) {
    var oldpos = ((((this.bi - this.cI) | 0) + this.eu) | 0);
    var a = ((oldpos + n) | 0);
    var b = this.eu;
    var newpos = ((a < b) ? a : b);
    if ((newpos === this.eu)) {
      this.bi = 0;
      this.cI = 0;
      this.et = 0;
    } else {
      while ((newpos >= this.fX)) {
        $p_sci_NewVectorIterator__advanceSlice__V(this);
      }
      var io = ((newpos - this.hx) | 0);
      if ((this.f4 > 1)) {
        $p_sci_NewVectorIterator__setA__I__I__V(this, io, (this.gS ^ io));
        this.gS = io;
      }
      this.et = this.bK.a.length;
      this.bi = (31 & io);
      this.cI = ((this.bi + ((this.eu - newpos) | 0)) | 0);
      if ((this.et > this.cI)) {
        this.et = this.cI;
      }
    }
  }
  return this;
});
$p.bb = (function(xs, start, len) {
  var xsLen = $m_jl_reflect_Array$().R(xs);
  var srcLen = ((this.cI - this.bi) | 0);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((start < 0) ? xsLen : ((xsLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var total$1 = ((total < 0) ? 0 : total);
  var copied = 0;
  var isBoxed = (xs instanceof $ac_O);
  while ((copied < total$1)) {
    if ((this.bi === this.et)) {
      $p_sci_NewVectorIterator__advance__V(this);
    }
    var a = ((total$1 - copied) | 0);
    var b = ((this.bK.a.length - this.bi) | 0);
    var count = ((a < b) ? a : b);
    if (isBoxed) {
      var src = this.bK;
      var srcPos = this.bi;
      var destPos = ((start + copied) | 0);
      src.r(srcPos, xs, destPos, count);
    } else {
      $m_s_Array$().dP(this.bK, this.bi, xs, ((start + copied) | 0), count);
    }
    this.bi = ((this.bi + count) | 0);
    copied = ((copied + count) | 0);
  }
  return total$1;
});
var $d_sci_NewVectorIterator = new $TypeData().i($c_sci_NewVectorIterator, "scala.collection.immutable.NewVectorIterator", ({
  fa: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  x: 1
}));
/** @constructor */
function $c_sci_NumericRange$NumericRangeIterator(self, num) {
  this.k0 = null;
  this.hA = null;
  this.gT = false;
  this.iK = null;
  this.jZ = null;
  this.k0 = self;
  this.hA = num;
  this.gT = (!self.g());
  this.iK = self.cy;
  this.jZ = (this.gT ? self.go() : self.cy);
}
$p = $c_sci_NumericRange$NumericRangeIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_NumericRange$NumericRangeIterator;
/** @constructor */
function $h_sci_NumericRange$NumericRangeIterator() {
}
$h_sci_NumericRange$NumericRangeIterator.prototype = $p;
$p.q = (function() {
  return (this.gT ? ((1 + this.hA.eT(new $c_s_math_Integral$IntegralOps(this.hA, new $c_s_math_Integral$IntegralOps(this.hA, this.jZ).o9(this.iK)).o8(this.k0.dL))) | 0) : 0);
});
$p.n = (function() {
  return this.gT;
});
$p.f = (function() {
  if ((!this.gT)) {
    $m_sc_Iterator$().C.f();
  }
  var value = this.iK;
  this.gT = (!$m_sr_BoxesRunTime$().o(value, this.jZ));
  this.iK = this.hA.cf(value, this.k0.dL);
  return value;
});
var $d_sci_NumericRange$NumericRangeIterator = new $TypeData().i($c_sci_NumericRange$NumericRangeIterator, "scala.collection.immutable.NumericRange$NumericRangeIterator", ({
  ff: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
function $ct_scm_ArrayBuilder__($thiz) {
  $thiz.k5 = 0;
  $thiz.lW = 0;
  return $thiz;
}
/** @constructor */
function $c_scm_ArrayBuilder() {
  this.k5 = 0;
  this.lW = 0;
}
$p = $c_scm_ArrayBuilder.prototype = new $h_O();
$p.constructor = $c_scm_ArrayBuilder;
/** @constructor */
function $h_scm_ArrayBuilder() {
}
$h_scm_ArrayBuilder.prototype = $p;
$p.bj = (function(size) {
  if ((this.k5 < size)) {
    this.q8(size);
  }
});
/** @constructor */
function $c_scm_ArraySeq$() {
  this.k8 = null;
  this.k7 = null;
  $n_scm_ArraySeq$ = this;
  this.k8 = new $c_sc_ClassTagSeqFactory$AnySeqDelegate(this);
  this.k7 = new $c_scm_ArraySeq$ofRef(new $ac_O(0));
}
$p = $c_scm_ArraySeq$.prototype = new $h_O();
$p.constructor = $c_scm_ArraySeq$;
/** @constructor */
function $h_scm_ArraySeq$() {
}
$h_scm_ArraySeq$.prototype = $p;
$p.pe = (function(it, evidence$1) {
  return this.kJ($m_s_Array$().mT(it, evidence$1));
});
$p.ji = (function(evidence$1) {
  return new $c_scm_Builder$$anon$1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$2) => this.kJ(x$2))), new $c_scm_ArrayBuilder$generic(evidence$1.bB()));
});
$p.kJ = (function(x) {
  if ((x === null)) {
    return null;
  }
  if ((x instanceof $ac_O)) {
    return new $c_scm_ArraySeq$ofRef(x);
  }
  if ((x instanceof $ac_I)) {
    return new $c_scm_ArraySeq$ofInt(x);
  }
  if ((x instanceof $ac_D)) {
    return new $c_scm_ArraySeq$ofDouble(x);
  }
  if ((x instanceof $ac_J)) {
    return new $c_scm_ArraySeq$ofLong(x);
  }
  if ((x instanceof $ac_F)) {
    return new $c_scm_ArraySeq$ofFloat(x);
  }
  if ((x instanceof $ac_C)) {
    return new $c_scm_ArraySeq$ofChar(x);
  }
  if ((x instanceof $ac_B)) {
    return new $c_scm_ArraySeq$ofByte(x);
  }
  if ((x instanceof $ac_S)) {
    return new $c_scm_ArraySeq$ofShort(x);
  }
  if ((x instanceof $ac_Z)) {
    return new $c_scm_ArraySeq$ofBoolean(x);
  }
  if ($isArrayOf_jl_Void(x, 1)) {
    return new $c_scm_ArraySeq$ofUnit(x);
  }
  throw new $c_s_MatchError(x);
});
$p.mG = (function(evidence$1) {
  return this.k7;
});
$p.mS = (function(it, evidence$1) {
  return this.pe(it, evidence$1);
});
var $d_scm_ArraySeq$ = new $TypeData().i($c_scm_ArraySeq$, "scala.collection.mutable.ArraySeq$", ({
  fD: 1,
  a: 1,
  bA: 1,
  by: 1,
  bz: 1,
  bH: 1
}));
var $n_scm_ArraySeq$;
function $m_scm_ArraySeq$() {
  if ((!$n_scm_ArraySeq$)) {
    $n_scm_ArraySeq$ = new $c_scm_ArraySeq$();
  }
  return $n_scm_ArraySeq$;
}
/** @constructor */
function $c_scm_HashMap$$anon$1(outer) {
  this.fc = 0;
  this.ew = null;
  this.hF = 0;
  this.hE = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_scm_HashMap$HashMapIterator__scm_HashMap__(this, outer);
}
$p = $c_scm_HashMap$$anon$1.prototype = new $h_scm_HashMap$HashMapIterator();
$p.constructor = $c_scm_HashMap$$anon$1;
/** @constructor */
function $h_scm_HashMap$$anon$1() {
}
$h_scm_HashMap$$anon$1.prototype = $p;
$p.ku = (function(nd) {
  return $ct_T2__O__O__(new $c_T2(), nd.fd, nd.dp);
});
var $d_scm_HashMap$$anon$1 = new $TypeData().i($c_scm_HashMap$$anon$1, "scala.collection.mutable.HashMap$$anon$1", ({
  fJ: 1,
  b1: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_scm_HashMap$$anon$4(outer) {
  this.fc = 0;
  this.ew = null;
  this.hF = 0;
  this.hE = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  $ct_scm_HashMap$HashMapIterator__scm_HashMap__(this, outer);
}
$p = $c_scm_HashMap$$anon$4.prototype = new $h_scm_HashMap$HashMapIterator();
$p.constructor = $c_scm_HashMap$$anon$4;
/** @constructor */
function $h_scm_HashMap$$anon$4() {
}
$h_scm_HashMap$$anon$4.prototype = $p;
$p.ku = (function(nd) {
  return nd;
});
var $d_scm_HashMap$$anon$4 = new $TypeData().i($c_scm_HashMap$$anon$4, "scala.collection.mutable.HashMap$$anon$4", ({
  fK: 1,
  b1: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_scm_HashMap$$anon$5(outer) {
  this.fc = 0;
  this.ew = null;
  this.hF = 0;
  this.hE = null;
  this.ka = 0;
  this.nQ = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.nQ = outer;
  $ct_scm_HashMap$HashMapIterator__scm_HashMap__(this, outer);
  this.ka = 0;
}
$p = $c_scm_HashMap$$anon$5.prototype = new $h_scm_HashMap$HashMapIterator();
$p.constructor = $c_scm_HashMap$$anon$5;
/** @constructor */
function $h_scm_HashMap$$anon$5() {
}
$h_scm_HashMap$$anon$5.prototype = $p;
$p.p = (function() {
  return this.ka;
});
$p.ku = (function(nd) {
  var $x_1 = $m_s_util_hashing_MurmurHash3$();
  var improvedHash = nd.e6;
  this.ka = $x_1.dD((improvedHash ^ ((improvedHash >>> 16) | 0)), $m_sr_Statics$().u(nd.dp));
  return this;
});
var $d_scm_HashMap$$anon$5 = new $TypeData().i($c_scm_HashMap$$anon$5, "scala.collection.mutable.HashMap$$anon$5", ({
  fL: 1,
  b1: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_scm_RedBlackTree$EntriesIterator(tree, start, end, evidence$1) {
  this.iQ = null;
  this.kc = null;
  this.ff = null;
  $ct_scm_RedBlackTree$TreeIterator__scm_RedBlackTree$Tree__s_Option__s_Option__s_math_Ordering__(this, tree, start, end, evidence$1);
}
$p = $c_scm_RedBlackTree$EntriesIterator.prototype = new $h_scm_RedBlackTree$TreeIterator();
$p.constructor = $c_scm_RedBlackTree$EntriesIterator;
/** @constructor */
function $h_scm_RedBlackTree$EntriesIterator() {
}
$h_scm_RedBlackTree$EntriesIterator.prototype = $p;
var $d_scm_RedBlackTree$EntriesIterator = new $TypeData().i($c_scm_RedBlackTree$EntriesIterator, "scala.collection.mutable.RedBlackTree$EntriesIterator", ({
  g1: 1,
  g4: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1
}));
/** @constructor */
function $c_s_math_Ordering$$anon$1(f$4, outer) {
  this.kd = null;
  this.m7 = null;
  this.kd = f$4;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.m7 = outer;
}
$p = $c_s_math_Ordering$$anon$1.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$$anon$1;
/** @constructor */
function $h_s_math_Ordering$$anon$1() {
}
$h_s_math_Ordering$$anon$1.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return this.m7.B(this.kd.l(x), this.kd.l(y));
});
var $d_s_math_Ordering$$anon$1 = new $TypeData().i($c_s_math_Ordering$$anon$1, "scala.math.Ordering$$anon$1", ({
  gp: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1
}));
/** @constructor */
function $c_s_math_Ordering$$anon$7(ord$5, f$6) {
  this.hJ = null;
  this.ey = null;
  this.hJ = ord$5;
  this.ey = f$6;
}
$p = $c_s_math_Ordering$$anon$7.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$$anon$7;
/** @constructor */
function $h_s_math_Ordering$$anon$7() {
}
$h_s_math_Ordering$$anon$7.prototype = $p;
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return this.hJ.B(this.ey.l(x), this.ey.l(y));
});
$p.bz = (function(x, y) {
  return this.hJ.bz(this.ey.l(x), this.ey.l(y));
});
$p.bQ = (function(x, y) {
  return this.hJ.bQ(this.ey.l(x), this.ey.l(y));
});
$p.bZ = (function(x, y) {
  return this.hJ.bZ(this.ey.l(x), this.ey.l(y));
});
var $d_s_math_Ordering$$anon$7 = new $TypeData().i($c_s_math_Ordering$$anon$7, "scala.math.Ordering$$anon$7", ({
  gq: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1
}));
function $f_s_math_Ordering$CachedReverse__isReverseOf__s_math_Ordering__Z($thiz, other) {
  return (other === $thiz.m8);
}
/** @constructor */
function $c_s_math_Ordering$Reverse(outer) {
  this.d3 = null;
  this.d3 = outer;
}
$p = $c_s_math_Ordering$Reverse.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Reverse;
/** @constructor */
function $h_s_math_Ordering$Reverse() {
}
$h_s_math_Ordering$Reverse.prototype = $p;
$p.ce = (function(other) {
  var x$2 = this.d3;
  return ((other === null) ? (x$2 === null) : other.m(x$2));
});
$p.B = (function(x, y) {
  return this.d3.B(y, x);
});
$p.bZ = (function(x, y) {
  return this.d3.bZ(y, x);
});
$p.bQ = (function(x, y) {
  return this.d3.bQ(y, x);
});
$p.bz = (function(x, y) {
  return this.d3.bz(y, x);
});
$p.cd = (function(x, y) {
  return this.d3.cd(y, x);
});
$p.bA = (function(x, y) {
  return this.d3.c0(x, y);
});
$p.c0 = (function(x, y) {
  return this.d3.bA(x, y);
});
$p.m = (function(obj) {
  if ((obj !== null)) {
    if ((this === obj)) {
      return true;
    }
  }
  if ((obj instanceof $c_s_math_Ordering$Reverse)) {
    var x = this.d3;
    var x$2 = obj.d3;
    return ((x === null) ? (x$2 === null) : x.m(x$2));
  }
  return false;
});
$p.p = (function() {
  return Math.imul(41, this.d3.p());
});
function $isArrayOf_s_math_Ordering$Reverse(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cx)));
}
var $d_s_math_Ordering$Reverse = new $TypeData().i($c_s_math_Ordering$Reverse, "scala.math.Ordering$Reverse", ({
  cx: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1
}));
/** @constructor */
function $c_s_math_Ordering$Tuple2Ordering(ord1, ord2) {
  this.hK = null;
  this.hL = null;
  this.hK = ord1;
  this.hL = ord2;
}
$p = $c_s_math_Ordering$Tuple2Ordering.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Tuple2Ordering;
/** @constructor */
function $h_s_math_Ordering$Tuple2Ordering() {
}
$h_s_math_Ordering$Tuple2Ordering.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.oI = (function(x, y) {
  var compare1 = this.hK.B(x.J(), y.J());
  if ((compare1 !== 0)) {
    return compare1;
  }
  return this.hL.B(x.D(), y.D());
});
$p.m = (function(obj) {
  if ((obj !== null)) {
    if ((this === obj)) {
      return true;
    }
  }
  if ((obj instanceof $c_s_math_Ordering$Tuple2Ordering)) {
    var x = this.hK;
    var x$2 = obj.hK;
    if (((x === null) ? (x$2 === null) : x.m(x$2))) {
      var x$3 = this.hL;
      var x$4 = obj.hL;
      return ((x$3 === null) ? (x$4 === null) : x$3.m(x$4));
    } else {
      return false;
    }
  }
  return false;
});
$p.p = (function() {
  var _1 = this.hK;
  var _2 = this.hL;
  var this$2 = $m_s_util_hashing_MurmurHash3$();
  var h = (-116390334);
  var i = 0;
  while ((i < 2)) {
    var $x_3 = h;
    var $x_2 = $m_sr_Statics$();
    var n = i;
    switch (n) {
      case 0: {
        var $x_1 = _1;
        break;
      }
      case 1: {
        var $x_1 = _2;
        break;
      }
      default: {
        var $x_1;
        throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 1)"));
      }
    }
    h = this$2.e($x_3, $x_2.u($x_1));
    i = ((1 + i) | 0);
  }
  return this$2.L(h, 2);
});
$p.B = (function(x, y) {
  return this.oI(x, y);
});
function $isArrayOf_s_math_Ordering$Tuple2Ordering(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cz)));
}
var $d_s_math_Ordering$Tuple2Ordering = new $TypeData().i($c_s_math_Ordering$Tuple2Ordering, "scala.math.Ordering$Tuple2Ordering", ({
  cz: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1
}));
/** @constructor */
function $c_s_reflect_ClassTag$GenericClassTag(runtimeClass) {
  this.hM = null;
  this.hM = runtimeClass;
}
$p = $c_s_reflect_ClassTag$GenericClassTag.prototype = new $h_O();
$p.constructor = $c_s_reflect_ClassTag$GenericClassTag;
/** @constructor */
function $h_s_reflect_ClassTag$GenericClassTag() {
}
$h_s_reflect_ClassTag$GenericClassTag.prototype = $p;
$p.m = (function(x) {
  return $f_s_reflect_ClassTag__equals__O__Z(this, x);
});
$p.p = (function() {
  return $m_sr_Statics$().u(this.hM);
});
$p.t = (function() {
  return $p_s_reflect_ClassTag__prettyprint$1__jl_Class__T(this, this.hM);
});
$p.bB = (function() {
  return this.hM;
});
$p.c1 = (function(len) {
  return this.hM.P.U(len);
});
var $d_s_reflect_ClassTag$GenericClassTag = new $TypeData().i($c_s_reflect_ClassTag$GenericClassTag, "scala.reflect.ClassTag$GenericClassTag", ({
  gF: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1
}));
/** @constructor */
function $c_T2$mcJJ$sp(_1$mcJ$sp_$_lo, _1$mcJ$sp_$_hi, _2$mcJ$sp_$_lo, _2$mcJ$sp_$_hi) {
  this.jB = null;
  this.jC = null;
  this.kf = 0;
  this.kg = 0;
  this.kh = 0;
  this.ki = 0;
  this.kf = _1$mcJ$sp_$_lo;
  this.kg = _1$mcJ$sp_$_hi;
  this.kh = _2$mcJ$sp_$_lo;
  this.ki = _2$mcJ$sp_$_hi;
  $ct_T2__O__O__(this, null, null);
}
$p = $c_T2$mcJJ$sp.prototype = new $h_T2();
$p.constructor = $c_T2$mcJJ$sp;
/** @constructor */
function $h_T2$mcJJ$sp() {
}
$h_T2$mcJJ$sp.prototype = $p;
$p.j2 = (function() {
  return $bL(this.kf, this.kg);
});
$p.j3 = (function() {
  return $bL(this.kh, this.ki);
});
$p.D = (function() {
  return $bL(this.kh, this.ki);
});
$p.J = (function() {
  return $bL(this.kf, this.kg);
});
var $d_T2$mcJJ$sp = new $TypeData().i($c_T2$mcJJ$sp, "scala.Tuple2$mcJJ$sp", ({
  dZ: 1,
  aR: 1,
  bv: 1,
  q: 1,
  c: 1,
  a: 1,
  dV: 1
}));
/** @constructor */
function $c_sc_Iterable$$anon$1(a$2) {
  this.lt = null;
  this.lt = a$2;
}
$p = $c_sc_Iterable$$anon$1.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_Iterable$$anon$1;
/** @constructor */
function $h_sc_Iterable$$anon$1() {
}
$h_sc_Iterable$$anon$1.prototype = $p;
$p.d = (function() {
  return new $c_sc_Iterator$$anon$20(this.lt);
});
$p.q = (function() {
  return 1;
});
var $d_sc_Iterable$$anon$1 = new $TypeData().i($c_sc_Iterable$$anon$1, "scala.collection.Iterable$$anon$1", ({
  ea: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.bX() + "(<not computed>)");
}
function $is_sc_View(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.V)));
}
function $isArrayOf_sc_View(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.V)));
}
function $f_sci_MapOps__transform__F2__sci_MapOps($thiz, f) {
  return $thiz.n1(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$1$2) => {
    var k = x$1$2.J();
    var v = x$1$2.D();
    return $ct_T2__O__O__(new $c_T2(), k, f.ah(k, v));
  })));
}
/** @constructor */
function $c_scm_ArrayBuilder$generic(elementClass) {
  this.k5 = 0;
  this.lW = 0;
  this.gU = null;
  this.lX = false;
  this.k6 = null;
  this.gU = elementClass;
  $ct_scm_ArrayBuilder__(this);
  this.lX = (elementClass === $d_C.l());
  this.k6 = [];
}
$p = $c_scm_ArrayBuilder$generic.prototype = new $h_scm_ArrayBuilder();
$p.constructor = $c_scm_ArrayBuilder$generic;
/** @constructor */
function $h_scm_ArrayBuilder$generic() {
}
$h_scm_ArrayBuilder$generic.prototype = $p;
$p.ml = (function(elem) {
  var unboxedElem = (this.lX ? $uC(elem) : ((elem === null) ? $m_scm_ArrayBuilder$().ie(this.gU) : elem));
  this.k6.push(unboxedElem);
  return this;
});
$p.oc = (function(xs) {
  var it = xs.d();
  while (it.n()) {
    this.ml(it.f());
  }
  return this;
});
$p.q8 = (function(size) {
});
$p.aS = (function() {
  return $m_scm_ArrayBuilder$().jm(((this.gU === $d_V.l()) ? $d_jl_Void.l() : (((this.gU === $d_sr_Null$.l()) || (this.gU === $d_sr_Nothing$.l())) ? $d_O.l() : this.gU)), this.k6);
});
$p.t = (function() {
  return "ArrayBuilder.generic";
});
$p.aa = (function(elem) {
  return this.ml(elem);
});
$p.bq = (function(elems) {
  return this.oc(elems);
});
var $d_scm_ArrayBuilder$generic = new $TypeData().i($c_scm_ArrayBuilder$generic, "scala.collection.mutable.ArrayBuilder$generic", ({
  fA: 1,
  fy: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1,
  a: 1
}));
function $f_scm_ArrayDequeOps__copySliceToArray__I__O__I__I__O($thiz, srcStart, dest, destStart, maxItems) {
  var until = ((1 + $m_jl_reflect_Array$().R(dest)) | 0);
  if (((destStart < 0) || (destStart >= until))) {
    throw $m_scg_CommonErrors$().fv(destStart, ((until - 1) | 0));
  }
  var idx = $thiz.aV;
  var a = ((((($thiz.aU - idx) | 0) & (($thiz.Q.a.length - 1) | 0)) - srcStart) | 0);
  var b = (($m_jl_reflect_Array$().R(dest) - destStart) | 0);
  var b$1 = ((a < b) ? a : b);
  var toCopy = ((maxItems < b$1) ? maxItems : b$1);
  if ((toCopy > 0)) {
    var idx$1 = $thiz.aV;
    var until$1 = ((($thiz.aU - idx$1) | 0) & (($thiz.Q.a.length - 1) | 0));
    if (((srcStart < 0) || (srcStart >= until$1))) {
      throw $m_scg_CommonErrors$().fv(srcStart, ((until$1 - 1) | 0));
    }
    var startIdx = ((($thiz.aV + srcStart) | 0) & (($thiz.Q.a.length - 1) | 0));
    var b$2 = (($thiz.Q.a.length - startIdx) | 0);
    var block1 = ((toCopy < b$2) ? toCopy : b$2);
    $m_s_Array$().dP($thiz.Q, startIdx, dest, destStart, block1);
    var block2 = ((toCopy - block1) | 0);
    if ((block2 > 0)) {
      $m_s_Array$().dP($thiz.Q, 0, dest, ((destStart + block1) | 0), block2);
    }
  }
  return dest;
}
/** @constructor */
function $c_scm_CheckedIndexedSeqView$CheckedIterator(self, mutationCount) {
  this.jD = null;
  this.ej = 0;
  this.bE = 0;
  this.m0 = null;
  this.lZ = 0;
  this.m0 = mutationCount;
  $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(this, self);
  this.lZ = (mutationCount.b6() | 0);
}
$p = $c_scm_CheckedIndexedSeqView$CheckedIterator.prototype = new $h_sc_IndexedSeqView$IndexedSeqViewIterator();
$p.constructor = $c_scm_CheckedIndexedSeqView$CheckedIterator;
/** @constructor */
function $h_scm_CheckedIndexedSeqView$CheckedIterator() {
}
$h_scm_CheckedIndexedSeqView$CheckedIterator.prototype = $p;
$p.n = (function() {
  $m_scm_MutationTracker$().kn(this.lZ, (this.m0.b6() | 0), "mutation occurred during iteration");
  return (this.bE > 0);
});
var $d_scm_CheckedIndexedSeqView$CheckedIterator = new $TypeData().i($c_scm_CheckedIndexedSeqView$CheckedIterator, "scala.collection.mutable.CheckedIndexedSeqView$CheckedIterator", ({
  fG: 1,
  bB: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
/** @constructor */
function $c_scm_CheckedIndexedSeqView$CheckedReverseIterator(self, mutationCount) {
  this.jE = null;
  this.bF = 0;
  this.fN = 0;
  this.m2 = null;
  this.m1 = 0;
  this.m2 = mutationCount;
  $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(this, self);
  this.m1 = (mutationCount.b6() | 0);
}
$p = $c_scm_CheckedIndexedSeqView$CheckedReverseIterator.prototype = new $h_sc_IndexedSeqView$IndexedSeqViewReverseIterator();
$p.constructor = $c_scm_CheckedIndexedSeqView$CheckedReverseIterator;
/** @constructor */
function $h_scm_CheckedIndexedSeqView$CheckedReverseIterator() {
}
$h_scm_CheckedIndexedSeqView$CheckedReverseIterator.prototype = $p;
$p.n = (function() {
  $m_scm_MutationTracker$().kn(this.m1, (this.m2.b6() | 0), "mutation occurred during iteration");
  return (this.bF > 0);
});
var $d_scm_CheckedIndexedSeqView$CheckedReverseIterator = new $TypeData().i($c_scm_CheckedIndexedSeqView$CheckedReverseIterator, "scala.collection.mutable.CheckedIndexedSeqView$CheckedReverseIterator", ({
  fH: 1,
  bC: 1,
  s: 1,
  b: 1,
  d: 1,
  t: 1,
  a: 1
}));
/** @constructor */
function $c_s_math_Ordering$Boolean$() {
}
$p = $c_s_math_Ordering$Boolean$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Boolean$;
/** @constructor */
function $h_s_math_Ordering$Boolean$() {
}
$h_s_math_Ordering$Boolean$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return ((((!(!x)) | 0) - ((!(!y)) | 0)) | 0);
});
var $d_s_math_Ordering$Boolean$ = new $TypeData().i($c_s_math_Ordering$Boolean$, "scala.math.Ordering$Boolean$", ({
  gr: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  gs: 1
}));
var $n_s_math_Ordering$Boolean$;
function $m_s_math_Ordering$Boolean$() {
  if ((!$n_s_math_Ordering$Boolean$)) {
    $n_s_math_Ordering$Boolean$ = new $c_s_math_Ordering$Boolean$();
  }
  return $n_s_math_Ordering$Boolean$;
}
/** @constructor */
function $c_s_math_Ordering$Byte$() {
}
$p = $c_s_math_Ordering$Byte$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Byte$;
/** @constructor */
function $h_s_math_Ordering$Byte$() {
}
$h_s_math_Ordering$Byte$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
var $d_s_math_Ordering$Byte$ = new $TypeData().i($c_s_math_Ordering$Byte$, "scala.math.Ordering$Byte$", ({
  gt: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  ct: 1
}));
var $n_s_math_Ordering$Byte$;
function $m_s_math_Ordering$Byte$() {
  if ((!$n_s_math_Ordering$Byte$)) {
    $n_s_math_Ordering$Byte$ = new $c_s_math_Ordering$Byte$();
  }
  return $n_s_math_Ordering$Byte$;
}
/** @constructor */
function $c_s_math_Ordering$Char$() {
}
$p = $c_s_math_Ordering$Char$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Char$;
/** @constructor */
function $h_s_math_Ordering$Char$() {
}
$h_s_math_Ordering$Char$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (($uC(x) - $uC(y)) | 0);
});
var $d_s_math_Ordering$Char$ = new $TypeData().i($c_s_math_Ordering$Char$, "scala.math.Ordering$Char$", ({
  gv: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  cu: 1
}));
var $n_s_math_Ordering$Char$;
function $m_s_math_Ordering$Char$() {
  if ((!$n_s_math_Ordering$Char$)) {
    $n_s_math_Ordering$Char$ = new $c_s_math_Ordering$Char$();
  }
  return $n_s_math_Ordering$Char$;
}
/** @constructor */
function $c_s_math_Ordering$DeprecatedDoubleOrdering$() {
}
$p = $c_s_math_Ordering$DeprecatedDoubleOrdering$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$DeprecatedDoubleOrdering$;
/** @constructor */
function $h_s_math_Ordering$DeprecatedDoubleOrdering$() {
}
$h_s_math_Ordering$DeprecatedDoubleOrdering$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return $m_jl_Double$().ko((+x), (+y));
});
var $d_s_math_Ordering$DeprecatedDoubleOrdering$ = new $TypeData().i($c_s_math_Ordering$DeprecatedDoubleOrdering$, "scala.math.Ordering$DeprecatedDoubleOrdering$", ({
  gw: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  gx: 1
}));
var $n_s_math_Ordering$DeprecatedDoubleOrdering$;
function $m_s_math_Ordering$DeprecatedDoubleOrdering$() {
  if ((!$n_s_math_Ordering$DeprecatedDoubleOrdering$)) {
    $n_s_math_Ordering$DeprecatedDoubleOrdering$ = new $c_s_math_Ordering$DeprecatedDoubleOrdering$();
  }
  return $n_s_math_Ordering$DeprecatedDoubleOrdering$;
}
/** @constructor */
function $c_s_math_Ordering$Long$() {
}
$p = $c_s_math_Ordering$Long$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Long$;
/** @constructor */
function $h_s_math_Ordering$Long$() {
}
$h_s_math_Ordering$Long$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  var $x_1 = $uJ(x);
  var x$1_$_lo = $x_1.l;
  var x$1_$_hi = $x_1.h;
  var $x_2 = $uJ(y);
  var y$1_$_lo = $x_2.l;
  var y$1_$_hi = $x_2.h;
  return ((x$1_$_hi === y$1_$_hi) ? (((((x$1_$_lo >>> 0) > (y$1_$_lo >>> 0)) | 0) - (((x$1_$_lo >>> 0) < (y$1_$_lo >>> 0)) | 0)) | 0) : ((((x$1_$_hi > y$1_$_hi) | 0) - ((x$1_$_hi < y$1_$_hi) | 0)) | 0));
});
var $d_s_math_Ordering$Long$ = new $TypeData().i($c_s_math_Ordering$Long$, "scala.math.Ordering$Long$", ({
  gz: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  cw: 1
}));
var $n_s_math_Ordering$Long$;
function $m_s_math_Ordering$Long$() {
  if ((!$n_s_math_Ordering$Long$)) {
    $n_s_math_Ordering$Long$ = new $c_s_math_Ordering$Long$();
  }
  return $n_s_math_Ordering$Long$;
}
/** @constructor */
function $c_s_math_Ordering$Short$() {
}
$p = $c_s_math_Ordering$Short$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Short$;
/** @constructor */
function $h_s_math_Ordering$Short$() {
}
$h_s_math_Ordering$Short$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
var $d_s_math_Ordering$Short$ = new $TypeData().i($c_s_math_Ordering$Short$, "scala.math.Ordering$Short$", ({
  gA: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  cy: 1
}));
var $n_s_math_Ordering$Short$;
function $m_s_math_Ordering$Short$() {
  if ((!$n_s_math_Ordering$Short$)) {
    $n_s_math_Ordering$Short$ = new $c_s_math_Ordering$Short$();
  }
  return $n_s_math_Ordering$Short$;
}
/** @constructor */
function $c_s_reflect_AnyValManifest() {
  this.aE = null;
}
$p = $c_s_reflect_AnyValManifest.prototype = new $h_O();
$p.constructor = $c_s_reflect_AnyValManifest;
/** @constructor */
function $h_s_reflect_AnyValManifest() {
}
$h_s_reflect_AnyValManifest.prototype = $p;
$p.t = (function() {
  return this.aE;
});
$p.m = (function(that) {
  return (this === that);
});
$p.p = (function() {
  return $systemIdentityHashCode(this);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ClassTypeManifest() {
}
$p = $c_s_reflect_ManifestFactory$ClassTypeManifest.prototype = new $h_O();
$p.constructor = $c_s_reflect_ManifestFactory$ClassTypeManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ClassTypeManifest() {
}
$h_s_reflect_ManifestFactory$ClassTypeManifest.prototype = $p;
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ho)));
}
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  var s$tailLocal1 = s;
  var n$tailLocal1 = n;
  while (true) {
    if (((n$tailLocal1 <= 0) || s$tailLocal1.g())) {
      return s$tailLocal1;
    } else {
      var n$tailLocal1$tmp1 = ((n$tailLocal1 - 1) | 0);
      var s$tailLocal1$tmp1 = s$tailLocal1.aG();
      n$tailLocal1 = n$tailLocal1$tmp1;
      s$tailLocal1 = s$tailLocal1$tmp1;
    }
  }
}
function $f_sc_StrictOptimizedMapOps__map__F1__sc_IterableOps($thiz, f) {
  var b = $thiz.gp().X();
  var it = $thiz.d();
  while (it.n()) {
    b.aa(f.l(it.f()));
  }
  return b.aS();
}
/** @constructor */
function $c_scm_AbstractIterable() {
}
$p = $c_scm_AbstractIterable.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_scm_AbstractIterable;
/** @constructor */
function $h_scm_AbstractIterable() {
}
$h_scm_AbstractIterable.prototype = $p;
$p.aN = (function() {
  return $m_scm_Iterable$();
});
function $isArrayOf_s_math_BigDecimal(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.g9)));
}
function $f_s_math_Numeric$ByteIsIntegral__plus__B__B__B($thiz, x, y) {
  return ((((x + y) | 0) << 24) >> 24);
}
function $f_s_math_Numeric$ByteIsIntegral__minus__B__B__B($thiz, x, y) {
  return ((((x - y) | 0) << 24) >> 24);
}
function $f_s_math_Numeric$ByteIsIntegral__times__B__B__B($thiz, x, y) {
  return ((Math.imul(x, y) << 24) >> 24);
}
function $f_s_math_Numeric$ByteIsIntegral__quot__B__B__B($thiz, x, y) {
  return ((((x / $checkIntDivisor(y)) | 0) << 24) >> 24);
}
function $f_s_math_Numeric$ByteIsIntegral__sign__B__B($thiz, x) {
  var x$1 = x;
  return ((((x$1 >> 31) | ((((-x$1) | 0) >>> 31) | 0)) << 24) >> 24);
}
function $f_s_math_Numeric$CharIsIntegral__plus__C__C__C($thiz, x, y) {
  return (65535 & ((x + y) | 0));
}
function $f_s_math_Numeric$CharIsIntegral__minus__C__C__C($thiz, x, y) {
  return (65535 & ((x - y) | 0));
}
function $f_s_math_Numeric$CharIsIntegral__times__C__C__C($thiz, x, y) {
  return (65535 & Math.imul(x, y));
}
function $f_s_math_Numeric$CharIsIntegral__quot__C__C__C($thiz, x, y) {
  return (65535 & ((x / $checkIntDivisor(y)) | 0));
}
function $f_s_math_Numeric$CharIsIntegral__sign__C__C($thiz, x) {
  var x$1 = x;
  return (65535 & ((x$1 >> 31) | ((((-x$1) | 0) >>> 31) | 0)));
}
function $f_s_math_Numeric$IntIsIntegral__plus__I__I__I($thiz, x, y) {
  return ((x + y) | 0);
}
function $f_s_math_Numeric$IntIsIntegral__minus__I__I__I($thiz, x, y) {
  return ((x - y) | 0);
}
function $f_s_math_Numeric$IntIsIntegral__times__I__I__I($thiz, x, y) {
  return Math.imul(x, y);
}
function $f_s_math_Numeric$IntIsIntegral__quot__I__I__I($thiz, x, y) {
  return ((x / $checkIntDivisor(y)) | 0);
}
function $f_s_math_Numeric$LongIsIntegral__plus__J__J__J($thiz, x_$_lo, x_$_hi, y_$_lo, y_$_hi) {
  var lo = ((x_$_lo + y_$_lo) | 0);
  var hi = ((((x_$_hi + y_$_hi) | 0) + (((lo >>> 0) < (x_$_lo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $f_s_math_Numeric$LongIsIntegral__minus__J__J__J($thiz, x_$_lo, x_$_hi, y_$_lo, y_$_hi) {
  var lo = ((x_$_lo - y_$_lo) | 0);
  var hi = ((((x_$_hi - y_$_hi) | 0) - (((lo >>> 0) > (x_$_lo >>> 0)) | 0)) | 0);
  return $bL(lo, hi);
}
function $f_s_math_Numeric$LongIsIntegral__times__J__J__J($thiz, x_$_lo, x_$_hi, y_$_lo, y_$_hi) {
  var a0 = (65535 & x_$_lo);
  var a1 = ((x_$_lo >>> 16) | 0);
  var b0 = (65535 & y_$_lo);
  var b1 = ((y_$_lo >>> 16) | 0);
  var a0b0 = Math.imul(a0, b0);
  var a1b0 = Math.imul(a1, b0);
  var a0b1 = Math.imul(a0, b1);
  var lo = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  var hi = ((((((((Math.imul(x_$_lo, y_$_hi) + Math.imul(x_$_hi, y_$_lo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
  return $bL(lo, hi);
}
function $f_s_math_Numeric$LongIsIntegral__quot__J__J__J($thiz, x_$_lo, x_$_hi, y_$_lo, y_$_hi) {
  return $m_RTLong$().mF(x_$_lo, x_$_hi, y_$_lo, y_$_hi);
}
function $f_s_math_Numeric$ShortIsIntegral__plus__S__S__S($thiz, x, y) {
  return ((((x + y) | 0) << 16) >> 16);
}
function $f_s_math_Numeric$ShortIsIntegral__minus__S__S__S($thiz, x, y) {
  return ((((x - y) | 0) << 16) >> 16);
}
function $f_s_math_Numeric$ShortIsIntegral__times__S__S__S($thiz, x, y) {
  return ((Math.imul(x, y) << 16) >> 16);
}
function $f_s_math_Numeric$ShortIsIntegral__quot__S__S__S($thiz, x, y) {
  return ((((x / $checkIntDivisor(y)) | 0) << 16) >> 16);
}
function $f_s_math_Numeric$ShortIsIntegral__sign__S__S($thiz, x) {
  var x$1 = x;
  return ((((x$1 >> 31) | ((((-x$1) | 0) >>> 31) | 0)) << 16) >> 16);
}
/** @constructor */
function $c_s_math_Ordering$Int$() {
  this.m8 = null;
  $n_s_math_Ordering$Int$ = this;
  this.m8 = new $c_s_math_Ordering$Reverse(this);
}
$p = $c_s_math_Ordering$Int$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Int$;
/** @constructor */
function $h_s_math_Ordering$Int$() {
}
$h_s_math_Ordering$Int$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering$CachedReverse__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  var x$1 = (x | 0);
  var y$1 = (y | 0);
  return ((((x$1 > y$1) | 0) - ((x$1 < y$1) | 0)) | 0);
});
var $d_s_math_Ordering$Int$ = new $TypeData().i($c_s_math_Ordering$Int$, "scala.math.Ordering$Int$", ({
  gy: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  cv: 1,
  gu: 1
}));
var $n_s_math_Ordering$Int$;
function $m_s_math_Ordering$Int$() {
  if ((!$n_s_math_Ordering$Int$)) {
    $n_s_math_Ordering$Int$ = new $c_s_math_Ordering$Int$();
  }
  return $n_s_math_Ordering$Int$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$BooleanManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$BooleanManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$BooleanManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$BooleanManifest() {
}
$h_s_reflect_ManifestFactory$BooleanManifest.prototype = $p;
$p.bB = (function() {
  return $d_Z.l();
});
$p.c1 = (function(len) {
  return new $ac_Z(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ByteManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$ByteManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ByteManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ByteManifest() {
}
$h_s_reflect_ManifestFactory$ByteManifest.prototype = $p;
$p.bB = (function() {
  return $d_B.l();
});
$p.c1 = (function(len) {
  return new $ac_B(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$CharManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$CharManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$CharManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$CharManifest() {
}
$h_s_reflect_ManifestFactory$CharManifest.prototype = $p;
$p.bB = (function() {
  return $d_C.l();
});
$p.c1 = (function(len) {
  return new $ac_C(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$DoubleManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$DoubleManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$DoubleManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$DoubleManifest() {
}
$h_s_reflect_ManifestFactory$DoubleManifest.prototype = $p;
$p.bB = (function() {
  return $d_D.l();
});
$p.c1 = (function(len) {
  return new $ac_D(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$FloatManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$FloatManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$FloatManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$FloatManifest() {
}
$h_s_reflect_ManifestFactory$FloatManifest.prototype = $p;
$p.bB = (function() {
  return $d_F.l();
});
$p.c1 = (function(len) {
  return new $ac_F(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$IntManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$IntManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$IntManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$IntManifest() {
}
$h_s_reflect_ManifestFactory$IntManifest.prototype = $p;
$p.bB = (function() {
  return $d_I.l();
});
$p.c1 = (function(len) {
  return new $ac_I(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$LongManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$LongManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$LongManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$LongManifest() {
}
$h_s_reflect_ManifestFactory$LongManifest.prototype = $p;
$p.bB = (function() {
  return $d_J.l();
});
$p.c1 = (function(len) {
  return new $ac_J(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$PhantomManifest() {
  this.ez = null;
}
$p = $c_s_reflect_ManifestFactory$PhantomManifest.prototype = new $h_s_reflect_ManifestFactory$ClassTypeManifest();
$p.constructor = $c_s_reflect_ManifestFactory$PhantomManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$PhantomManifest() {
}
$h_s_reflect_ManifestFactory$PhantomManifest.prototype = $p;
$p.t = (function() {
  return this.ez;
});
$p.m = (function(that) {
  return (this === that);
});
$p.p = (function() {
  return $systemIdentityHashCode(this);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ShortManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$ShortManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ShortManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ShortManifest() {
}
$h_s_reflect_ManifestFactory$ShortManifest.prototype = $p;
$p.bB = (function() {
  return $d_S.l();
});
$p.c1 = (function(len) {
  return new $ac_S(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$UnitManifest() {
  this.aE = null;
}
$p = $c_s_reflect_ManifestFactory$UnitManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$UnitManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$UnitManifest() {
}
$h_s_reflect_ManifestFactory$UnitManifest.prototype = $p;
$p.bB = (function() {
  return $d_V.l();
});
$p.c1 = (function(len) {
  return new ($d_jl_Void.r().C)(len);
});
/** @constructor */
function $c_sc_AbstractView() {
}
$p = $c_sc_AbstractView.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractView;
/** @constructor */
function $h_sc_AbstractView() {
}
$h_sc_AbstractView.prototype = $p;
$p.aN = (function() {
  return $m_sc_View$();
});
$p.t = (function() {
  return $f_sc_View__toString__T(this);
});
$p.bd = (function() {
  return "View";
});
function $is_s_math_Numeric$BigDecimalAsIfIntegral(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.cs)));
}
function $isArrayOf_s_math_Numeric$BigDecimalAsIfIntegral(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cs)));
}
/** @constructor */
function $c_s_reflect_ManifestFactory$AnyManifest$() {
  this.ez = null;
  this.ez = "Any";
  $m_sci_Nil$();
}
$p = $c_s_reflect_ManifestFactory$AnyManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$AnyManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$AnyManifest$() {
}
$h_s_reflect_ManifestFactory$AnyManifest$.prototype = $p;
$p.bB = (function() {
  return $d_O.l();
});
$p.c1 = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$AnyManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$AnyManifest$, "scala.reflect.ManifestFactory$AnyManifest$", ({
  gG: 1,
  aN: 1,
  aM: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$AnyManifest$;
function $m_s_reflect_ManifestFactory$AnyManifest$() {
  if ((!$n_s_reflect_ManifestFactory$AnyManifest$)) {
    $n_s_reflect_ManifestFactory$AnyManifest$ = new $c_s_reflect_ManifestFactory$AnyManifest$();
  }
  return $n_s_reflect_ManifestFactory$AnyManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$BooleanManifest$() {
  this.aE = null;
  this.aE = "Boolean";
}
$p = $c_s_reflect_ManifestFactory$BooleanManifest$.prototype = new $h_s_reflect_ManifestFactory$BooleanManifest();
$p.constructor = $c_s_reflect_ManifestFactory$BooleanManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$BooleanManifest$() {
}
$h_s_reflect_ManifestFactory$BooleanManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$BooleanManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$BooleanManifest$, "scala.reflect.ManifestFactory$BooleanManifest$", ({
  gI: 1,
  gH: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$BooleanManifest$;
function $m_s_reflect_ManifestFactory$BooleanManifest$() {
  if ((!$n_s_reflect_ManifestFactory$BooleanManifest$)) {
    $n_s_reflect_ManifestFactory$BooleanManifest$ = new $c_s_reflect_ManifestFactory$BooleanManifest$();
  }
  return $n_s_reflect_ManifestFactory$BooleanManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ByteManifest$() {
  this.aE = null;
  this.aE = "Byte";
}
$p = $c_s_reflect_ManifestFactory$ByteManifest$.prototype = new $h_s_reflect_ManifestFactory$ByteManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ByteManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ByteManifest$() {
}
$h_s_reflect_ManifestFactory$ByteManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$ByteManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ByteManifest$, "scala.reflect.ManifestFactory$ByteManifest$", ({
  gK: 1,
  gJ: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$ByteManifest$;
function $m_s_reflect_ManifestFactory$ByteManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ByteManifest$)) {
    $n_s_reflect_ManifestFactory$ByteManifest$ = new $c_s_reflect_ManifestFactory$ByteManifest$();
  }
  return $n_s_reflect_ManifestFactory$ByteManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$CharManifest$() {
  this.aE = null;
  this.aE = "Char";
}
$p = $c_s_reflect_ManifestFactory$CharManifest$.prototype = new $h_s_reflect_ManifestFactory$CharManifest();
$p.constructor = $c_s_reflect_ManifestFactory$CharManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$CharManifest$() {
}
$h_s_reflect_ManifestFactory$CharManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$CharManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$CharManifest$, "scala.reflect.ManifestFactory$CharManifest$", ({
  gM: 1,
  gL: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$CharManifest$;
function $m_s_reflect_ManifestFactory$CharManifest$() {
  if ((!$n_s_reflect_ManifestFactory$CharManifest$)) {
    $n_s_reflect_ManifestFactory$CharManifest$ = new $c_s_reflect_ManifestFactory$CharManifest$();
  }
  return $n_s_reflect_ManifestFactory$CharManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$DoubleManifest$() {
  this.aE = null;
  this.aE = "Double";
}
$p = $c_s_reflect_ManifestFactory$DoubleManifest$.prototype = new $h_s_reflect_ManifestFactory$DoubleManifest();
$p.constructor = $c_s_reflect_ManifestFactory$DoubleManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$DoubleManifest$() {
}
$h_s_reflect_ManifestFactory$DoubleManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$DoubleManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$DoubleManifest$, "scala.reflect.ManifestFactory$DoubleManifest$", ({
  gO: 1,
  gN: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$DoubleManifest$;
function $m_s_reflect_ManifestFactory$DoubleManifest$() {
  if ((!$n_s_reflect_ManifestFactory$DoubleManifest$)) {
    $n_s_reflect_ManifestFactory$DoubleManifest$ = new $c_s_reflect_ManifestFactory$DoubleManifest$();
  }
  return $n_s_reflect_ManifestFactory$DoubleManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$FloatManifest$() {
  this.aE = null;
  this.aE = "Float";
}
$p = $c_s_reflect_ManifestFactory$FloatManifest$.prototype = new $h_s_reflect_ManifestFactory$FloatManifest();
$p.constructor = $c_s_reflect_ManifestFactory$FloatManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$FloatManifest$() {
}
$h_s_reflect_ManifestFactory$FloatManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$FloatManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$FloatManifest$, "scala.reflect.ManifestFactory$FloatManifest$", ({
  gQ: 1,
  gP: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$FloatManifest$;
function $m_s_reflect_ManifestFactory$FloatManifest$() {
  if ((!$n_s_reflect_ManifestFactory$FloatManifest$)) {
    $n_s_reflect_ManifestFactory$FloatManifest$ = new $c_s_reflect_ManifestFactory$FloatManifest$();
  }
  return $n_s_reflect_ManifestFactory$FloatManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$IntManifest$() {
  this.aE = null;
  this.aE = "Int";
}
$p = $c_s_reflect_ManifestFactory$IntManifest$.prototype = new $h_s_reflect_ManifestFactory$IntManifest();
$p.constructor = $c_s_reflect_ManifestFactory$IntManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$IntManifest$() {
}
$h_s_reflect_ManifestFactory$IntManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$IntManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$IntManifest$, "scala.reflect.ManifestFactory$IntManifest$", ({
  gS: 1,
  gR: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$IntManifest$;
function $m_s_reflect_ManifestFactory$IntManifest$() {
  if ((!$n_s_reflect_ManifestFactory$IntManifest$)) {
    $n_s_reflect_ManifestFactory$IntManifest$ = new $c_s_reflect_ManifestFactory$IntManifest$();
  }
  return $n_s_reflect_ManifestFactory$IntManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$LongManifest$() {
  this.aE = null;
  this.aE = "Long";
}
$p = $c_s_reflect_ManifestFactory$LongManifest$.prototype = new $h_s_reflect_ManifestFactory$LongManifest();
$p.constructor = $c_s_reflect_ManifestFactory$LongManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$LongManifest$() {
}
$h_s_reflect_ManifestFactory$LongManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$LongManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$LongManifest$, "scala.reflect.ManifestFactory$LongManifest$", ({
  gU: 1,
  gT: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$LongManifest$;
function $m_s_reflect_ManifestFactory$LongManifest$() {
  if ((!$n_s_reflect_ManifestFactory$LongManifest$)) {
    $n_s_reflect_ManifestFactory$LongManifest$ = new $c_s_reflect_ManifestFactory$LongManifest$();
  }
  return $n_s_reflect_ManifestFactory$LongManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$NothingManifest$() {
  this.ez = null;
  this.ez = "Nothing";
  $m_sci_Nil$();
}
$p = $c_s_reflect_ManifestFactory$NothingManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$NothingManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$NothingManifest$() {
}
$h_s_reflect_ManifestFactory$NothingManifest$.prototype = $p;
$p.bB = (function() {
  return $d_sr_Nothing$.l();
});
$p.c1 = (function(len) {
  return new ($d_sr_Nothing$.r().C)(len);
});
var $d_s_reflect_ManifestFactory$NothingManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$NothingManifest$, "scala.reflect.ManifestFactory$NothingManifest$", ({
  gV: 1,
  aN: 1,
  aM: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$NothingManifest$;
function $m_s_reflect_ManifestFactory$NothingManifest$() {
  if ((!$n_s_reflect_ManifestFactory$NothingManifest$)) {
    $n_s_reflect_ManifestFactory$NothingManifest$ = new $c_s_reflect_ManifestFactory$NothingManifest$();
  }
  return $n_s_reflect_ManifestFactory$NothingManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$NullManifest$() {
  this.ez = null;
  this.ez = "Null";
  $m_sci_Nil$();
}
$p = $c_s_reflect_ManifestFactory$NullManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$NullManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$NullManifest$() {
}
$h_s_reflect_ManifestFactory$NullManifest$.prototype = $p;
$p.bB = (function() {
  return $d_sr_Null$.l();
});
$p.c1 = (function(len) {
  return new ($d_sr_Null$.r().C)(len);
});
var $d_s_reflect_ManifestFactory$NullManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$NullManifest$, "scala.reflect.ManifestFactory$NullManifest$", ({
  gW: 1,
  aN: 1,
  aM: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$NullManifest$;
function $m_s_reflect_ManifestFactory$NullManifest$() {
  if ((!$n_s_reflect_ManifestFactory$NullManifest$)) {
    $n_s_reflect_ManifestFactory$NullManifest$ = new $c_s_reflect_ManifestFactory$NullManifest$();
  }
  return $n_s_reflect_ManifestFactory$NullManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ObjectManifest$() {
  this.ez = null;
  this.ez = "Object";
  $m_sci_Nil$();
}
$p = $c_s_reflect_ManifestFactory$ObjectManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ObjectManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ObjectManifest$() {
}
$h_s_reflect_ManifestFactory$ObjectManifest$.prototype = $p;
$p.bB = (function() {
  return $d_O.l();
});
$p.c1 = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$ObjectManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ObjectManifest$, "scala.reflect.ManifestFactory$ObjectManifest$", ({
  gX: 1,
  aN: 1,
  aM: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$ObjectManifest$;
function $m_s_reflect_ManifestFactory$ObjectManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ObjectManifest$)) {
    $n_s_reflect_ManifestFactory$ObjectManifest$ = new $c_s_reflect_ManifestFactory$ObjectManifest$();
  }
  return $n_s_reflect_ManifestFactory$ObjectManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ShortManifest$() {
  this.aE = null;
  this.aE = "Short";
}
$p = $c_s_reflect_ManifestFactory$ShortManifest$.prototype = new $h_s_reflect_ManifestFactory$ShortManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ShortManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ShortManifest$() {
}
$h_s_reflect_ManifestFactory$ShortManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$ShortManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ShortManifest$, "scala.reflect.ManifestFactory$ShortManifest$", ({
  gZ: 1,
  gY: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$ShortManifest$;
function $m_s_reflect_ManifestFactory$ShortManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ShortManifest$)) {
    $n_s_reflect_ManifestFactory$ShortManifest$ = new $c_s_reflect_ManifestFactory$ShortManifest$();
  }
  return $n_s_reflect_ManifestFactory$ShortManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$UnitManifest$() {
  this.aE = null;
  this.aE = "Unit";
}
$p = $c_s_reflect_ManifestFactory$UnitManifest$.prototype = new $h_s_reflect_ManifestFactory$UnitManifest();
$p.constructor = $c_s_reflect_ManifestFactory$UnitManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$UnitManifest$() {
}
$h_s_reflect_ManifestFactory$UnitManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$UnitManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$UnitManifest$, "scala.reflect.ManifestFactory$UnitManifest$", ({
  h1: 1,
  h0: 1,
  af: 1,
  a: 1,
  X: 1,
  W: 1,
  c: 1,
  T: 1,
  a0: 1
}));
var $n_s_reflect_ManifestFactory$UnitManifest$;
function $m_s_reflect_ManifestFactory$UnitManifest$() {
  if ((!$n_s_reflect_ManifestFactory$UnitManifest$)) {
    $n_s_reflect_ManifestFactory$UnitManifest$ = new $c_s_reflect_ManifestFactory$UnitManifest$();
  }
  return $n_s_reflect_ManifestFactory$UnitManifest$;
}
/** @constructor */
function $c_Lfairweir_core_Rejection$$anon$1(\u03b4name$2, _$ordinal$2) {
  this.ii = null;
  this.ii = \u03b4name$2;
}
$p = $c_Lfairweir_core_Rejection$$anon$1.prototype = new $h_Lfairweir_core_Rejection();
$p.constructor = $c_Lfairweir_core_Rejection$$anon$1;
/** @constructor */
function $h_Lfairweir_core_Rejection$$anon$1() {
}
$h_Lfairweir_core_Rejection$$anon$1.prototype = $p;
$p.M = (function() {
  return 0;
});
$p.N = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.O = (function() {
  return this.ii;
});
$p.t = (function() {
  return this.ii;
});
$p.p = (function() {
  return $f_T__hashCode__I(this.ii);
});
var $d_Lfairweir_core_Rejection$$anon$1 = new $TypeData().i($c_Lfairweir_core_Rejection$$anon$1, "fairweir.core.Rejection$$anon$1", ({
  cI: 1,
  cG: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1,
  aF: 1,
  a1: 1,
  ae: 1,
  aC: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Simulation$Event$$anon$4(\u03b4name$2, _$ordinal$2) {
  this.ik = null;
  this.ik = \u03b4name$2;
}
$p = $c_Lfairweir_sim_Simulation$Event$$anon$4.prototype = new $h_Lfairweir_sim_Simulation$Event();
$p.constructor = $c_Lfairweir_sim_Simulation$Event$$anon$4;
/** @constructor */
function $h_Lfairweir_sim_Simulation$Event$$anon$4() {
}
$h_Lfairweir_sim_Simulation$Event$$anon$4.prototype = $p;
$p.M = (function() {
  return 0;
});
$p.N = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.O = (function() {
  return this.ik;
});
$p.t = (function() {
  return this.ik;
});
$p.p = (function() {
  return $f_T__hashCode__I(this.ik);
});
var $d_Lfairweir_sim_Simulation$Event$$anon$4 = new $TypeData().i($c_Lfairweir_sim_Simulation$Event$$anon$4, "fairweir.sim.Simulation$Event$$anon$4", ({
  cS: 1,
  aG: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1,
  aF: 1,
  a1: 1,
  ae: 1,
  aC: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Strategy$$anon$1() {
  this.gJ = null;
  $ct_Lfairweir_sim_Strategy__T__(this, "Straight to the provider");
}
$p = $c_Lfairweir_sim_Strategy$$anon$1.prototype = new $h_Lfairweir_sim_Strategy();
$p.constructor = $c_Lfairweir_sim_Strategy$$anon$1;
/** @constructor */
function $h_Lfairweir_sim_Strategy$$anon$1() {
}
$h_Lfairweir_sim_Strategy$$anon$1.prototype = $p;
$p.M = (function() {
  return 0;
});
$p.N = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.O = (function() {
  return "Direct";
});
$p.t = (function() {
  return "Direct";
});
$p.p = (function() {
  return $f_T__hashCode__I("Direct");
});
var $d_Lfairweir_sim_Strategy$$anon$1 = new $TypeData().i($c_Lfairweir_sim_Strategy$$anon$1, "fairweir.sim.Strategy$$anon$1", ({
  cV: 1,
  aH: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1,
  aF: 1,
  a1: 1,
  ae: 1,
  aC: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Strategy$$anon$2() {
  this.gJ = null;
  $ct_Lfairweir_sim_Strategy__T__(this, "One shared queue");
}
$p = $c_Lfairweir_sim_Strategy$$anon$2.prototype = new $h_Lfairweir_sim_Strategy();
$p.constructor = $c_Lfairweir_sim_Strategy$$anon$2;
/** @constructor */
function $h_Lfairweir_sim_Strategy$$anon$2() {
}
$h_Lfairweir_sim_Strategy$$anon$2.prototype = $p;
$p.M = (function() {
  return 0;
});
$p.N = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.O = (function() {
  return "SharedQueue";
});
$p.t = (function() {
  return "SharedQueue";
});
$p.p = (function() {
  return $f_T__hashCode__I("SharedQueue");
});
var $d_Lfairweir_sim_Strategy$$anon$2 = new $TypeData().i($c_Lfairweir_sim_Strategy$$anon$2, "fairweir.sim.Strategy$$anon$2", ({
  cW: 1,
  aH: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1,
  aF: 1,
  a1: 1,
  ae: 1,
  aC: 1
}));
/** @constructor */
function $c_Lfairweir_sim_Strategy$$anon$3() {
  this.gJ = null;
  $ct_Lfairweir_sim_Strategy__T__(this, "fairweir");
}
$p = $c_Lfairweir_sim_Strategy$$anon$3.prototype = new $h_Lfairweir_sim_Strategy();
$p.constructor = $c_Lfairweir_sim_Strategy$$anon$3;
/** @constructor */
function $h_Lfairweir_sim_Strategy$$anon$3() {
}
$h_Lfairweir_sim_Strategy$$anon$3.prototype = $p;
$p.M = (function() {
  return 0;
});
$p.N = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.O = (function() {
  return "Fair";
});
$p.t = (function() {
  return "Fair";
});
$p.p = (function() {
  return $f_T__hashCode__I("Fair");
});
var $d_Lfairweir_sim_Strategy$$anon$3 = new $TypeData().i($c_Lfairweir_sim_Strategy$$anon$3, "fairweir.sim.Strategy$$anon$3", ({
  cX: 1,
  aH: 1,
  c: 1,
  q: 1,
  a: 1,
  ag: 1,
  aF: 1,
  a1: 1,
  ae: 1,
  aC: 1
}));
function $f_sc_Seq__equals__O__Z($thiz, o) {
  if (($thiz === o)) {
    return true;
  } else {
    if ($is_sc_Seq(o)) {
      if (o.ia($thiz)) {
        return $thiz.fx(o);
      }
    }
    return false;
  }
}
function $is_sc_Seq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.m)));
}
function $isArrayOf_sc_Seq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.m)));
}
function $ct_sc_SeqView$Sorted__sc_SeqOps__I__s_math_Ordering__($thiz, underlying_, len, ord) {
  $thiz.dW = len;
  $thiz.gL = ord;
  $thiz.hr = underlying_;
  $thiz.jL = false;
  return $thiz;
}
function $ct_sc_SeqView$Sorted__sc_SeqOps__s_math_Ordering__($thiz, underlying, ord) {
  $ct_sc_SeqView$Sorted__sc_SeqOps__I__s_math_Ordering__($thiz, underlying, underlying.k(), ord);
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Sorted() {
  this.dW = 0;
  this.gL = null;
  this.hr = null;
  this.jL = false;
  this.lF = null;
  this.lG = false;
}
$p = $c_sc_SeqView$Sorted.prototype = new $h_O();
$p.constructor = $c_sc_SeqView$Sorted;
/** @constructor */
function $h_sc_SeqView$Sorted() {
}
$h_sc_SeqView$Sorted.prototype = $p;
$p.dQ = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.ec = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.bb = (function(dest, start, n) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, dest, start, n);
});
$p.e9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.w = (function() {
  return this.d().f();
});
$p.gk = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.c2 = (function() {
  return new $c_sc_SeqView$Sorted$ReverseSorted(this).d();
});
$p.bs = (function(len) {
  return $f_sc_IterableOps__sizeCompare__I__I(this, len);
});
$p.gq = (function() {
  return $m_sc_View$().X();
});
$p.bX = (function() {
  return "SeqView";
});
$p.aN = (function() {
  return $m_sc_View$();
});
$p.t = (function() {
  return $f_sc_View__toString__T(this);
});
$p.jl = (function() {
  if ((!this.lG)) {
    var len = this.dW;
    if ((len === 0)) {
      var res = $m_sci_Nil$();
    } else if ((len === 1)) {
      $m_sci_List$();
      var elems = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [this.hr.w()]);
      var res = $m_sci_Nil$().jk(elems);
    } else {
      var arr = new $ac_O(len);
      this.hr.bb(arr, 0, 2147483647);
      $m_ju_Arrays$().h4(arr, this.gL);
      var res = $m_sci_ArraySeq$().gv(arr);
    }
    this.jL = true;
    this.hr = null;
    this.lF = res;
    this.lG = true;
  }
  return this.lF;
});
$p.nb = (function() {
  return (this.jL ? this.jl() : this.hr);
});
$p.s = (function(i) {
  return this.jl().s(i);
});
$p.k = (function() {
  return this.dW;
});
$p.d = (function() {
  return $m_sc_Iterator$().C.eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.jl().d())));
});
$p.q = (function() {
  return this.dW;
});
$p.g = (function() {
  return (this.dW === 0);
});
$p.kX = (function(ord1) {
  var x$2 = this.gL;
  if (((ord1 === null) ? (x$2 === null) : ord1.m(x$2))) {
    return this;
  } else {
    return (ord1.ce(this.gL) ? new $c_sc_SeqView$Sorted$ReverseSorted(this) : $ct_sc_SeqView$Sorted__sc_SeqOps__I__s_math_Ordering__(new $c_sc_SeqView$Sorted(), this.nb(), this.dW, ord1));
  }
});
$p.bR = (function(ord) {
  return this.kX(ord);
});
var $d_sc_SeqView$Sorted = new $TypeData().i($c_sc_SeqView$Sorted, "scala.collection.SeqView$Sorted", ({
  eq: 1,
  b: 1,
  d: 1,
  g: 1,
  k: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  ah: 1
}));
function $p_sc_SeqView$Sorted$ReverseSorted___reversed__sc_SeqView$Reverse($thiz) {
  if ((!$thiz.lI)) {
    $thiz.lH = $ct_sc_SeqView$Reverse__sc_SeqOps__(new $c_sc_SeqView$Reverse(), $thiz.dH.jl());
    $thiz.lI = true;
  }
  return $thiz.lH;
}
/** @constructor */
function $c_sc_SeqView$Sorted$ReverseSorted(outer) {
  this.lH = null;
  this.lI = false;
  this.dH = null;
  if ((outer === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  }
  this.dH = outer;
}
$p = $c_sc_SeqView$Sorted$ReverseSorted.prototype = new $h_O();
$p.constructor = $c_sc_SeqView$Sorted$ReverseSorted;
/** @constructor */
function $h_sc_SeqView$Sorted$ReverseSorted() {
}
$h_sc_SeqView$Sorted$ReverseSorted.prototype = $p;
$p.dQ = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.ec = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.bb = (function(dest, start, n) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, dest, start, n);
});
$p.e9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.w = (function() {
  return this.d().f();
});
$p.gk = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.c2 = (function() {
  return this.dH.d();
});
$p.bs = (function(len) {
  return $f_sc_IterableOps__sizeCompare__I__I(this, len);
});
$p.gq = (function() {
  return $m_sc_View$().X();
});
$p.bX = (function() {
  return "SeqView";
});
$p.aN = (function() {
  return $m_sc_View$();
});
$p.t = (function() {
  return $f_sc_View__toString__T(this);
});
$p.s = (function(i) {
  return $p_sc_SeqView$Sorted$ReverseSorted___reversed__sc_SeqView$Reverse(this).s(i);
});
$p.k = (function() {
  return this.dH.dW;
});
$p.d = (function() {
  return $m_sc_Iterator$().C.eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => $p_sc_SeqView$Sorted$ReverseSorted___reversed__sc_SeqView$Reverse(this).d())));
});
$p.q = (function() {
  return this.dH.dW;
});
$p.g = (function() {
  return (this.dH.dW === 0);
});
$p.kX = (function(ord1) {
  var x$2 = this.dH.gL;
  if (((ord1 === null) ? (x$2 === null) : ord1.m(x$2))) {
    return this.dH;
  } else {
    return (ord1.ce(this.dH.gL) ? this : $ct_sc_SeqView$Sorted__sc_SeqOps__I__s_math_Ordering__(new $c_sc_SeqView$Sorted(), this.dH.nb(), this.dH.dW, ord1));
  }
});
$p.bR = (function(ord) {
  return this.kX(ord);
});
var $d_sc_SeqView$Sorted$ReverseSorted = new $TypeData().i($c_sc_SeqView$Sorted$ReverseSorted, "scala.collection.SeqView$Sorted$ReverseSorted", ({
  er: 1,
  b: 1,
  d: 1,
  g: 1,
  k: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  ah: 1
}));
/** @constructor */
function $c_sc_View$$anon$1(it$3) {
  this.lK = null;
  this.lK = it$3;
}
$p = $c_sc_View$$anon$1.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_View$$anon$1;
/** @constructor */
function $h_sc_View$$anon$1() {
}
$h_sc_View$$anon$1.prototype = $p;
$p.d = (function() {
  return this.lK.b6();
});
var $d_sc_View$$anon$1 = new $TypeData().i($c_sc_View$$anon$1, "scala.collection.View$$anon$1", ({
  eA: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1
}));
/** @constructor */
function $c_sc_View$Concat(prefix, suffix) {
  this.iF = null;
  this.iG = null;
  this.iF = prefix;
  this.iG = suffix;
}
$p = $c_sc_View$Concat.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_View$Concat;
/** @constructor */
function $h_sc_View$Concat() {
}
$h_sc_View$Concat.prototype = $p;
$p.d = (function() {
  return this.iF.d().eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.iG.d())));
});
$p.q = (function() {
  var prefixSize = this.iF.q();
  if ((prefixSize >= 0)) {
    var suffixSize = this.iG.q();
    return ((suffixSize >= 0) ? ((prefixSize + suffixSize) | 0) : (-1));
  } else {
    return (-1);
  }
});
$p.g = (function() {
  return (this.iF.g() && this.iG.g());
});
var $d_sc_View$Concat = new $TypeData().i($c_sc_View$Concat, "scala.collection.View$Concat", ({
  eB: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1
}));
function $ct_sc_View$Map__sc_IterableOps__F1__($thiz, underlying, f) {
  $thiz.gM = underlying;
  $thiz.iH = f;
  return $thiz;
}
/** @constructor */
function $c_sc_View$Map() {
  this.gM = null;
  this.iH = null;
}
$p = $c_sc_View$Map.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_View$Map;
/** @constructor */
function $h_sc_View$Map() {
}
$h_sc_View$Map.prototype = $p;
$p.d = (function() {
  var this$1 = this.gM.d();
  return new $c_sc_Iterator$$anon$9(this.iH, this$1);
});
$p.q = (function() {
  return this.gM.q();
});
$p.g = (function() {
  return this.gM.g();
});
var $d_sc_View$Map = new $TypeData().i($c_sc_View$Map, "scala.collection.View$Map", ({
  bI: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1
}));
/** @constructor */
function $c_s_math_Numeric$ByteIsIntegral$() {
}
$p = $c_s_math_Numeric$ByteIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$ByteIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$ByteIsIntegral$() {
}
$h_s_math_Numeric$ByteIsIntegral$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
$p.cf = (function(x, y) {
  return $f_s_math_Numeric$ByteIsIntegral__plus__B__B__B(this, (x | 0), (y | 0));
});
$p.dC = (function(x, y) {
  return $f_s_math_Numeric$ByteIsIntegral__minus__B__B__B(this, (x | 0), (y | 0));
});
$p.eS = (function(x, y) {
  return $f_s_math_Numeric$ByteIsIntegral__times__B__B__B(this, (x | 0), (y | 0));
});
$p.fw = (function(x, y) {
  return $f_s_math_Numeric$ByteIsIntegral__quot__B__B__B(this, (x | 0), (y | 0));
});
$p.bY = (function(x) {
  return ((x << 24) >> 24);
});
$p.eT = (function(x) {
  return (x | 0);
});
$p.h2 = (function(x) {
  return $f_s_math_Numeric$ByteIsIntegral__sign__B__B(this, (x | 0));
});
var $d_s_math_Numeric$ByteIsIntegral$ = new $TypeData().i($c_s_math_Numeric$ByteIsIntegral$, "scala.math.Numeric$ByteIsIntegral$", ({
  gd: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  aE: 1,
  aD: 1,
  gc: 1,
  ct: 1
}));
var $n_s_math_Numeric$ByteIsIntegral$;
function $m_s_math_Numeric$ByteIsIntegral$() {
  if ((!$n_s_math_Numeric$ByteIsIntegral$)) {
    $n_s_math_Numeric$ByteIsIntegral$ = new $c_s_math_Numeric$ByteIsIntegral$();
  }
  return $n_s_math_Numeric$ByteIsIntegral$;
}
/** @constructor */
function $c_s_math_Numeric$CharIsIntegral$() {
}
$p = $c_s_math_Numeric$CharIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$CharIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$CharIsIntegral$() {
}
$h_s_math_Numeric$CharIsIntegral$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (($uC(x) - $uC(y)) | 0);
});
$p.cf = (function(x, y) {
  return $bC($f_s_math_Numeric$CharIsIntegral__plus__C__C__C(this, $uC(x), $uC(y)));
});
$p.dC = (function(x, y) {
  return $bC($f_s_math_Numeric$CharIsIntegral__minus__C__C__C(this, $uC(x), $uC(y)));
});
$p.eS = (function(x, y) {
  return $bC($f_s_math_Numeric$CharIsIntegral__times__C__C__C(this, $uC(x), $uC(y)));
});
$p.fw = (function(x, y) {
  return $bC($f_s_math_Numeric$CharIsIntegral__quot__C__C__C(this, $uC(x), $uC(y)));
});
$p.bY = (function(x) {
  return $bC((65535 & x));
});
$p.eT = (function(x) {
  return $uC(x);
});
$p.h2 = (function(x) {
  return $bC($f_s_math_Numeric$CharIsIntegral__sign__C__C(this, $uC(x)));
});
var $d_s_math_Numeric$CharIsIntegral$ = new $TypeData().i($c_s_math_Numeric$CharIsIntegral$, "scala.math.Numeric$CharIsIntegral$", ({
  gf: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  aE: 1,
  aD: 1,
  ge: 1,
  cu: 1
}));
var $n_s_math_Numeric$CharIsIntegral$;
function $m_s_math_Numeric$CharIsIntegral$() {
  if ((!$n_s_math_Numeric$CharIsIntegral$)) {
    $n_s_math_Numeric$CharIsIntegral$ = new $c_s_math_Numeric$CharIsIntegral$();
  }
  return $n_s_math_Numeric$CharIsIntegral$;
}
/** @constructor */
function $c_s_math_Numeric$IntIsIntegral$() {
}
$p = $c_s_math_Numeric$IntIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$IntIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$IntIsIntegral$() {
}
$h_s_math_Numeric$IntIsIntegral$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  var x$1 = (x | 0);
  var y$1 = (y | 0);
  return ((((x$1 > y$1) | 0) - ((x$1 < y$1) | 0)) | 0);
});
$p.cf = (function(x, y) {
  return $f_s_math_Numeric$IntIsIntegral__plus__I__I__I(this, (x | 0), (y | 0));
});
$p.dC = (function(x, y) {
  return $f_s_math_Numeric$IntIsIntegral__minus__I__I__I(this, (x | 0), (y | 0));
});
$p.eS = (function(x, y) {
  return $f_s_math_Numeric$IntIsIntegral__times__I__I__I(this, (x | 0), (y | 0));
});
$p.fw = (function(x, y) {
  return $f_s_math_Numeric$IntIsIntegral__quot__I__I__I(this, (x | 0), (y | 0));
});
$p.bY = (function(x) {
  return x;
});
$p.eT = (function(x) {
  return (x | 0);
});
$p.h2 = (function(x) {
  var x$1 = (x | 0);
  return ((x$1 >> 31) | ((((-x$1) | 0) >>> 31) | 0));
});
var $d_s_math_Numeric$IntIsIntegral$ = new $TypeData().i($c_s_math_Numeric$IntIsIntegral$, "scala.math.Numeric$IntIsIntegral$", ({
  gh: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  aE: 1,
  aD: 1,
  gg: 1,
  cv: 1
}));
var $n_s_math_Numeric$IntIsIntegral$;
function $m_s_math_Numeric$IntIsIntegral$() {
  if ((!$n_s_math_Numeric$IntIsIntegral$)) {
    $n_s_math_Numeric$IntIsIntegral$ = new $c_s_math_Numeric$IntIsIntegral$();
  }
  return $n_s_math_Numeric$IntIsIntegral$;
}
/** @constructor */
function $c_s_math_Numeric$LongIsIntegral$() {
}
$p = $c_s_math_Numeric$LongIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$LongIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$LongIsIntegral$() {
}
$h_s_math_Numeric$LongIsIntegral$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  var $x_1 = $uJ(x);
  var x$1_$_lo = $x_1.l;
  var x$1_$_hi = $x_1.h;
  var $x_2 = $uJ(y);
  var y$1_$_lo = $x_2.l;
  var y$1_$_hi = $x_2.h;
  return ((x$1_$_hi === y$1_$_hi) ? (((((x$1_$_lo >>> 0) > (y$1_$_lo >>> 0)) | 0) - (((x$1_$_lo >>> 0) < (y$1_$_lo >>> 0)) | 0)) | 0) : ((((x$1_$_hi > y$1_$_hi) | 0) - ((x$1_$_hi < y$1_$_hi) | 0)) | 0));
});
$p.cf = (function(x, y) {
  var $x_2 = $uJ(x);
  var $x_1 = $uJ(y);
  return $f_s_math_Numeric$LongIsIntegral__plus__J__J__J(this, $x_2.l, $x_2.h, $x_1.l, $x_1.h);
});
$p.dC = (function(x, y) {
  var $x_2 = $uJ(x);
  var $x_1 = $uJ(y);
  return $f_s_math_Numeric$LongIsIntegral__minus__J__J__J(this, $x_2.l, $x_2.h, $x_1.l, $x_1.h);
});
$p.eS = (function(x, y) {
  var $x_2 = $uJ(x);
  var $x_1 = $uJ(y);
  return $f_s_math_Numeric$LongIsIntegral__times__J__J__J(this, $x_2.l, $x_2.h, $x_1.l, $x_1.h);
});
$p.fw = (function(x, y) {
  var $x_2 = $uJ(x);
  var $x_1 = $uJ(y);
  return $f_s_math_Numeric$LongIsIntegral__quot__J__J__J(this, $x_2.l, $x_2.h, $x_1.l, $x_1.h);
});
$p.bY = (function(x) {
  var hi = (x >> 31);
  return $bL(x, hi);
});
$p.eT = (function(x) {
  var $x_1 = $uJ(x);
  return $s_RTLong__toInt__I__I__I($x_1.l, $x_1.h);
});
$p.h2 = (function(x) {
  var $x_2 = $m_s_math_package$();
  var $x_1 = $uJ(x);
  return $x_2.ql($x_1.l, $x_1.h);
});
var $d_s_math_Numeric$LongIsIntegral$ = new $TypeData().i($c_s_math_Numeric$LongIsIntegral$, "scala.math.Numeric$LongIsIntegral$", ({
  gj: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  aE: 1,
  aD: 1,
  gi: 1,
  cw: 1
}));
var $n_s_math_Numeric$LongIsIntegral$;
function $m_s_math_Numeric$LongIsIntegral$() {
  if ((!$n_s_math_Numeric$LongIsIntegral$)) {
    $n_s_math_Numeric$LongIsIntegral$ = new $c_s_math_Numeric$LongIsIntegral$();
  }
  return $n_s_math_Numeric$LongIsIntegral$;
}
/** @constructor */
function $c_s_math_Numeric$ShortIsIntegral$() {
}
$p = $c_s_math_Numeric$ShortIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$ShortIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$ShortIsIntegral$() {
}
$h_s_math_Numeric$ShortIsIntegral$.prototype = $p;
$p.bZ = (function(x, y) {
  return $f_s_math_Ordering__lteq__O__O__Z(this, x, y);
});
$p.bQ = (function(x, y) {
  return $f_s_math_Ordering__gteq__O__O__Z(this, x, y);
});
$p.bz = (function(x, y) {
  return $f_s_math_Ordering__lt__O__O__Z(this, x, y);
});
$p.cd = (function(x, y) {
  return $f_s_math_Ordering__equiv__O__O__Z(this, x, y);
});
$p.bA = (function(x, y) {
  return $f_s_math_Ordering__max__O__O__O(this, x, y);
});
$p.c0 = (function(x, y) {
  return $f_s_math_Ordering__min__O__O__O(this, x, y);
});
$p.ce = (function(other) {
  return $f_s_math_Ordering__isReverseOf__s_math_Ordering__Z(this, other);
});
$p.B = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
$p.cf = (function(x, y) {
  return $f_s_math_Numeric$ShortIsIntegral__plus__S__S__S(this, (x | 0), (y | 0));
});
$p.dC = (function(x, y) {
  return $f_s_math_Numeric$ShortIsIntegral__minus__S__S__S(this, (x | 0), (y | 0));
});
$p.eS = (function(x, y) {
  return $f_s_math_Numeric$ShortIsIntegral__times__S__S__S(this, (x | 0), (y | 0));
});
$p.fw = (function(x, y) {
  return $f_s_math_Numeric$ShortIsIntegral__quot__S__S__S(this, (x | 0), (y | 0));
});
$p.bY = (function(x) {
  return ((x << 16) >> 16);
});
$p.eT = (function(x) {
  return (x | 0);
});
$p.h2 = (function(x) {
  return $f_s_math_Numeric$ShortIsIntegral__sign__S__S(this, (x | 0));
});
var $d_s_math_Numeric$ShortIsIntegral$ = new $TypeData().i($c_s_math_Numeric$ShortIsIntegral$, "scala.math.Numeric$ShortIsIntegral$", ({
  gm: 1,
  A: 1,
  a: 1,
  Q: 1,
  S: 1,
  R: 1,
  aE: 1,
  aD: 1,
  gl: 1,
  cy: 1
}));
var $n_s_math_Numeric$ShortIsIntegral$;
function $m_s_math_Numeric$ShortIsIntegral$() {
  if ((!$n_s_math_Numeric$ShortIsIntegral$)) {
    $n_s_math_Numeric$ShortIsIntegral$ = new $c_s_math_Numeric$ShortIsIntegral$();
  }
  return $n_s_math_Numeric$ShortIsIntegral$;
}
function $f_sr_IntegralProxy__to__O__sci_NumericRange$Inclusive($thiz, end) {
  $m_sci_NumericRange$();
  var $x_1 = $thiz;
  return new $c_sci_NumericRange$Inclusive($bL($x_1.gg, $x_1.gh), end, $bL(1, 0), $m_s_math_Numeric$LongIsIntegral$());
}
function $f_sc_Map__equals__O__Z($thiz, o) {
  if (($thiz === o)) {
    return true;
  } else if ($is_sc_Map(o)) {
    if (($thiz.an() === o.an())) {
      try {
        return $thiz.ib(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((map$1) => ((kv$2) => $m_sr_BoxesRunTime$().o(map$1.fu(kv$2.J(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => $m_sc_Map$().lE.b6()))), kv$2.D())))(o)));
      } catch (e) {
        if (false) {
          return false;
        } else {
          throw e;
        }
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function $is_sc_Map(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.a2)));
}
function $isArrayOf_sc_Map(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a2)));
}
/** @constructor */
function $c_sr_RichLong(self_$_lo, self_$_hi) {
  this.gg = 0;
  this.gh = 0;
  this.gg = self_$_lo;
  this.gh = self_$_hi;
}
$p = $c_sr_RichLong.prototype = new $h_O();
$p.constructor = $c_sr_RichLong;
/** @constructor */
function $h_sr_RichLong() {
}
$h_sr_RichLong.prototype = $p;
$p.t = (function() {
  return $f_s_Proxy__toString__T(this);
});
$p.oJ = (function(that) {
  var x_$_lo = this.gg;
  var x_$_hi = this.gh;
  var $x_1 = $uJ(that);
  var y_$_lo = $x_1.l;
  var y_$_hi = $x_1.h;
  return ((x_$_hi === y_$_hi) ? (((((x_$_lo >>> 0) > (y_$_lo >>> 0)) | 0) - (((x_$_lo >>> 0) < (y_$_lo >>> 0)) | 0)) | 0) : ((((x_$_hi > y_$_hi) | 0) - ((x_$_hi < y_$_hi) | 0)) | 0));
});
$p.p = (function() {
  var this$_$_lo = this.gg;
  var this$_$_hi = this.gh;
  return (this$_$_lo ^ this$_$_hi);
});
$p.m = (function(x$0) {
  return $m_sr_RichLong$().p2(this.gg, this.gh, x$0);
});
function $isArrayOf_sr_RichLong(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cB)));
}
var $d_sr_RichLong = new $TypeData().i($c_sr_RichLong, "scala.runtime.RichLong", ({
  cB: 1,
  gC: 1,
  dX: 1,
  dY: 1,
  a5: 1,
  gn: 1,
  hf: 1,
  hj: 1,
  hm: 1,
  hg: 1,
  hb: 1
}));
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.dw = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.gk = (function(suffix) {
  return this.dw(suffix);
});
$p.an = (function() {
  return this.k();
});
$p.c2 = (function() {
  return this.d7().d();
});
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.kW = (function(otherSize) {
  return this.bs(otherSize);
});
$p.bs = (function(len) {
  return $f_sc_IterableOps__sizeCompare__I__I(this, len);
});
$p.g = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.fx = (function(that) {
  return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.ia = (function(that) {
  return true;
});
$p.m = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().kV(this);
});
$p.t = (function() {
  return $f_sc_Iterable__toString__T(this);
});
/** @constructor */
function $c_sc_AbstractSeqView() {
}
$p = $c_sc_AbstractSeqView.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_AbstractSeqView;
/** @constructor */
function $h_sc_AbstractSeqView() {
}
$h_sc_AbstractSeqView.prototype = $p;
$p.gk = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.c2 = (function() {
  return this.d7().d();
});
$p.bs = (function(len) {
  return $f_sc_IterableOps__sizeCompare__I__I(this, len);
});
$p.g = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.bd = (function() {
  return "SeqView";
});
$p.bR = (function(ord) {
  return $ct_sc_SeqView$Sorted__sc_SeqOps__s_math_Ordering__(new $c_sc_SeqView$Sorted(), this, ord);
});
function $is_sc_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.r)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.r)));
}
function $is_sc_LinearSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.am)));
}
function $isArrayOf_sc_LinearSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.am)));
}
/** @constructor */
function $c_sc_View$Empty$() {
}
$p = $c_sc_View$Empty$.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_View$Empty$;
/** @constructor */
function $h_sc_View$Empty$() {
}
$h_sc_View$Empty$.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.p = (function() {
  return 67081517;
});
$p.M = (function() {
  return 0;
});
$p.O = (function() {
  return "Empty";
});
$p.N = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.d = (function() {
  return $m_sc_Iterator$().C;
});
$p.q = (function() {
  return 0;
});
$p.g = (function() {
  return true;
});
var $d_sc_View$Empty$ = new $TypeData().i($c_sc_View$Empty$, "scala.collection.View$Empty$", ({
  eC: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  c: 1,
  q: 1
}));
var $n_sc_View$Empty$;
function $m_sc_View$Empty$() {
  if ((!$n_sc_View$Empty$)) {
    $n_sc_View$Empty$ = new $c_sc_View$Empty$();
  }
  return $n_sc_View$Empty$;
}
/** @constructor */
function $c_sc_AbstractMap() {
}
$p = $c_sc_AbstractMap.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractMap;
/** @constructor */
function $h_sc_AbstractMap() {
}
$h_sc_AbstractMap.prototype = $p;
$p.fu = (function(key, default$1) {
  return $f_sc_MapOps__getOrElse__O__F0__O(this, key, default$1);
});
$p.l = (function(key) {
  return $f_sc_MapOps__apply__O__O(this, key);
});
$p.fz = (function() {
  return new $c_sc_MapOps$$anon$3(this);
});
$p.dz = (function(f) {
  $f_sc_MapOps__foreachEntry__F2__V(this, f);
});
$p.mE = (function(key) {
  return $f_sc_MapOps__default__O__O(this, key);
});
$p.gl = (function(key) {
  return $f_sc_MapOps__contains__O__Z(this, key);
});
$p.n1 = (function(f) {
  return $f_sc_MapOps__map__F1__sc_IterableOps(this, f);
});
$p.e9 = (function(sb, start, sep, end) {
  return $f_sc_MapOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, sb, start, sep, end);
});
$p.m = (function(o) {
  return $f_sc_Map__equals__O__Z(this, o);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().pI(this);
});
$p.bd = (function() {
  return "Map";
});
$p.t = (function() {
  return $f_sc_Iterable__toString__T(this);
});
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.fR = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.fR = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.s = (function(idx) {
  return this.fR.s(idx);
});
$p.k = (function() {
  return this.fR.k();
});
$p.d = (function() {
  return this.fR.d();
});
$p.q = (function() {
  return this.fR.q();
});
$p.g = (function() {
  return this.fR.g();
});
var $d_sc_SeqView$Id = new $TypeData().i($c_sc_SeqView$Id, "scala.collection.SeqView$Id", ({
  bF: 1,
  aw: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1
}));
function $ct_sc_SeqView$Map__sc_SeqOps__F1__($thiz, underlying, f) {
  $thiz.iE = underlying;
  $thiz.jK = f;
  $ct_sc_View$Map__sc_IterableOps__F1__($thiz, underlying, f);
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Map() {
  this.gM = null;
  this.iH = null;
  this.iE = null;
  this.jK = null;
}
$p = $c_sc_SeqView$Map.prototype = new $h_sc_View$Map();
$p.constructor = $c_sc_SeqView$Map;
/** @constructor */
function $h_sc_SeqView$Map() {
}
$h_sc_SeqView$Map.prototype = $p;
$p.gk = (function(suffix) {
  return $f_sc_IterableOps__concat__sc_IterableOnce__O(this, suffix);
});
$p.g = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.s = (function(idx) {
  return this.jK.l(this.iE.s(idx));
});
$p.k = (function() {
  return this.iE.k();
});
$p.bR = (function(ord) {
  return $ct_sc_SeqView$Sorted__sc_SeqOps__s_math_Ordering__(new $c_sc_SeqView$Sorted(), this, ord);
});
function $ct_sc_SeqView$Reverse__sc_SeqOps__($thiz, underlying) {
  $thiz.fS = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Reverse() {
  this.fS = null;
}
$p = $c_sc_SeqView$Reverse.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Reverse;
/** @constructor */
function $h_sc_SeqView$Reverse() {
}
$h_sc_SeqView$Reverse.prototype = $p;
$p.s = (function(i) {
  return this.fS.s(((((this.k() - 1) | 0) - i) | 0));
});
$p.k = (function() {
  return this.fS.k();
});
$p.d = (function() {
  return this.fS.c2();
});
$p.q = (function() {
  return this.fS.q();
});
$p.g = (function() {
  return this.fS.g();
});
var $d_sc_SeqView$Reverse = new $TypeData().i($c_sc_SeqView$Reverse, "scala.collection.SeqView$Reverse", ({
  bG: 1,
  aw: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1
}));
function $f_scm_MapOps__update__O__O__V($thiz, key, value) {
  $thiz.aa($ct_T2__O__O__(new $c_T2(), key, value));
}
function $f_sci_Map__withDefaultValue__O__sci_Map($thiz, d) {
  return new $c_sci_Map$WithDefault($thiz, new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((_$1$2) => d)));
}
function $is_sci_Map(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.ad)));
}
function $isArrayOf_sci_Map(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ad)));
}
/** @constructor */
function $c_sc_AbstractIndexedSeqView() {
}
$p = $c_sc_AbstractIndexedSeqView.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_AbstractIndexedSeqView;
/** @constructor */
function $h_sc_AbstractIndexedSeqView() {
}
$h_sc_AbstractIndexedSeqView.prototype = $p;
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.bd = (function() {
  return "IndexedSeqView";
});
function $f_sc_SortedMap__equals__O__Z($thiz, that) {
  if (($thiz === that)) {
    return true;
  }
  if ($is_sc_SortedMap(that)) {
    var x = that.g0;
    var x$2 = $thiz.g0;
    if (((x === null) ? (x$2 === null) : x.m(x$2))) {
      if (($thiz.an() === that.an())) {
        var i1 = $thiz.d();
        var i2 = that.d();
        var allEqual = true;
        while ((allEqual && i1.n())) {
          var kv1 = i1.f();
          var kv2 = i2.f();
          allEqual = ($thiz.g0.cd(kv1.J(), kv2.J()) && $m_sr_BoxesRunTime$().o(kv1.D(), kv2.D()));
        }
        return allEqual;
      } else {
        return false;
      }
    }
  }
  return $f_sc_Map__equals__O__Z($thiz, that);
}
function $is_sc_SortedMap(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.aU)));
}
function $isArrayOf_sc_SortedMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aU)));
}
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.fR = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), this);
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), this);
});
$p.bd = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  e6: 1,
  bF: 1,
  aw: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1,
  o: 1,
  aI: 1
}));
/** @constructor */
function $c_sc_IndexedSeqView$Map(underlying, f) {
  this.gM = null;
  this.iH = null;
  this.iE = null;
  this.jK = null;
  $ct_sc_SeqView$Map__sc_SeqOps__F1__(this, underlying, f);
}
$p = $c_sc_IndexedSeqView$Map.prototype = new $h_sc_SeqView$Map();
$p.constructor = $c_sc_IndexedSeqView$Map;
/** @constructor */
function $h_sc_IndexedSeqView$Map() {
}
$h_sc_IndexedSeqView$Map.prototype = $p;
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), this);
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), this);
});
$p.bd = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Map = new $TypeData().i($c_sc_IndexedSeqView$Map, "scala.collection.IndexedSeqView$Map", ({
  e7: 1,
  ep: 1,
  bI: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1,
  o: 1,
  aI: 1
}));
/** @constructor */
function $c_sc_IndexedSeqView$Reverse(underlying) {
  this.fS = null;
  $ct_sc_SeqView$Reverse__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Reverse.prototype = new $h_sc_SeqView$Reverse();
$p.constructor = $c_sc_IndexedSeqView$Reverse;
/** @constructor */
function $h_sc_IndexedSeqView$Reverse() {
}
$h_sc_IndexedSeqView$Reverse.prototype = $p;
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), this);
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), this);
});
$p.bd = (function() {
  return "IndexedSeqView";
});
var $d_sc_IndexedSeqView$Reverse = new $TypeData().i($c_sc_IndexedSeqView$Reverse, "scala.collection.IndexedSeqView$Reverse", ({
  e8: 1,
  bG: 1,
  aw: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1,
  o: 1,
  aI: 1
}));
/** @constructor */
function $c_sci_AbstractSeq() {
}
$p = $c_sci_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_sci_AbstractSeq;
/** @constructor */
function $h_sci_AbstractSeq() {
}
$h_sci_AbstractSeq.prototype = $p;
/** @constructor */
function $c_scm_ArrayBufferView(underlying, mutationCount) {
  this.k4 = null;
  this.k3 = null;
  this.k4 = underlying;
  this.k3 = mutationCount;
}
$p = $c_scm_ArrayBufferView.prototype = new $h_sc_AbstractIndexedSeqView();
$p.constructor = $c_scm_ArrayBufferView;
/** @constructor */
function $h_scm_ArrayBufferView() {
}
$h_scm_ArrayBufferView.prototype = $p;
$p.s = (function(n) {
  return this.k4.s(n);
});
$p.k = (function() {
  return this.k4.G;
});
$p.bX = (function() {
  return "ArrayBufferView";
});
$p.d = (function() {
  return new $c_scm_CheckedIndexedSeqView$CheckedIterator(this, this.k3);
});
$p.c2 = (function() {
  return new $c_scm_CheckedIndexedSeqView$CheckedReverseIterator(this, this.k3);
});
var $d_scm_ArrayBufferView = new $TypeData().i($c_scm_ArrayBufferView, "scala.collection.mutable.ArrayBufferView", ({
  fx: 1,
  e0: 1,
  aw: 1,
  a7: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  a: 1,
  V: 1,
  k: 1,
  ah: 1,
  o: 1,
  aI: 1
}));
/** @constructor */
function $c_scm_PriorityQueue(ord) {
  this.iO = null;
  this.U = null;
  this.iO = ord;
  this.U = new $c_scm_PriorityQueue$ResizableArrayAccess();
  var this$2 = this.U;
  var s = ((1 + this.U.G) | 0);
  this$2.G = s;
}
$p = $c_scm_PriorityQueue.prototype = new $h_scm_AbstractIterable();
$p.constructor = $c_scm_PriorityQueue;
/** @constructor */
function $h_scm_PriorityQueue() {
}
$h_scm_PriorityQueue.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.bj = (function(size) {
});
$p.k = (function() {
  return ((this.U.G - 1) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.g = (function() {
  return (this.U.G < 2);
});
$p.mQ = (function(as, m) {
  var k = m;
  while (true) {
    if ((k > 1)) {
      var $x_4 = this.iO;
      var num = k;
      var $x_3 = $x_4.bz(as.a[(((num + ((num >>> 31) | 0)) | 0) >> 1)], as.a[k]);
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var $x_2 = this.U;
      var $x_1 = k;
      var num$1 = k;
      $x_2.pW($x_1, (((num$1 + ((num$1 >>> 31) | 0)) | 0) >> 1));
      var num$2 = k;
      k = (((num$2 + ((num$2 >>> 31) | 0)) | 0) >> 1);
    } else {
      break;
    }
  }
});
$p.ja = (function(as, m, n) {
  var k = m;
  while ((n >= (k << 1))) {
    var j = (k << 1);
    if (((j < n) && this.iO.bz(as.a[j], as.a[((1 + j) | 0)]))) {
      j = ((1 + j) | 0);
    }
    if (this.iO.bQ(as.a[k], as.a[j])) {
      return (k !== m);
    } else {
      var h = as.a[k];
      as.a[k] = as.a[j];
      as.a[j] = h;
      k = j;
    }
  }
  return (k !== m);
});
$p.or = (function(elem) {
  this.U.n4(1);
  this.U.as.a[this.U.G] = elem;
  this.mQ(this.U.as, this.U.G);
  var this$6 = this.U;
  var s = ((1 + this.U.G) | 0);
  this$6.G = s;
  return this;
});
$p.mk = (function(xs) {
  var from = this.U.G;
  var this$2 = xs.d();
  while (this$2.n()) {
    this.qg(this$2.f());
  }
  this.qf(from);
  return this;
});
$p.qg = (function(elem) {
  this.U.n4(1);
  this.U.as.a[this.U.G] = elem;
  var this$4 = this.U;
  var s = ((1 + this.U.G) | 0);
  this$4.G = s;
});
$p.qf = (function(from) {
  var n = this.k();
  if ((from <= 2)) {
    var x = (((n + ((n >>> 31) | 0)) | 0) >> 1);
    if ((!(x < 1))) {
      var i = x;
      while (true) {
        var x0 = i;
        this.ja(this.U.as, x0, n);
        if ((i === 1)) {
          break;
        }
        i = ((i - 1) | 0);
      }
    }
  } else if ((((n - from) | 0) < 4)) {
    if ((!(from > n))) {
      var i$1 = from;
      while (true) {
        var x0$1 = i$1;
        this.mQ(this.U.as, x0$1);
        if ((i$1 === n)) {
          break;
        }
        i$1 = ((1 + i$1) | 0);
      }
    }
  } else {
    var elem = (((from + ((from >>> 31) | 0)) | 0) >> 1);
    var elem$1 = 0;
    elem$1 = elem;
    var elems = $ct_sjsr_WrappedVarArgs__sjs_js_Array__(new $c_sjsr_WrappedVarArgs(), [elem$1]);
    var queue = new $c_scm_Queue(16).j4(elems);
    var x$1 = (((n + ((n >>> 31) | 0)) | 0) >> 1);
    var end = elem$1;
    var isEmpty$4 = (x$1 <= end);
    var scala$collection$immutable$Range$$lastElement$1 = ((1 + end) | 0);
    if ((!isEmpty$4)) {
      var i$2 = x$1;
      while (true) {
        var x0$3 = i$2;
        if (this.ja(this.U.as, x0$3, n)) {
          var parent = (((x0$3 + ((x0$3 >>> 31) | 0)) | 0) >> 1);
          if ((parent < elem$1)) {
            elem$1 = parent;
            queue.j5(parent);
          }
        }
        if ((i$2 === scala$collection$immutable$Range$$lastElement$1)) {
          break;
        }
        i$2 = ((i$2 - 1) | 0);
      }
    }
    while ((!queue.g())) {
      var i$3 = (queue.q3(false) | 0);
      if (this.ja(this.U.as, i$3, n)) {
        var parent$1 = (((i$3 + ((i$3 >>> 31) | 0)) | 0) >> 1);
        if (((parent$1 < elem$1) && (parent$1 > 0))) {
          elem$1 = parent$1;
          queue.j5(parent$1);
        }
      }
    }
  }
});
$p.oX = (function() {
  if ((this.U.G > 1)) {
    var this$3 = this.U;
    var s = ((this.U.G - 1) | 0);
    this$3.G = s;
    var result = this.U.as.a[1];
    this.U.as.a[1] = this.U.as.a[this.U.G];
    this.U.as.a[this.U.G] = null;
    this.ja(this.U.as, 1, ((this.U.G - 1) | 0));
    return result;
  } else {
    throw new $c_ju_NoSuchElementException("no element to remove from heap");
  }
});
$p.d = (function() {
  return this.U.l1().d().eL(1);
});
$p.t = (function() {
  $m_sci_List$();
  var coll = this.d();
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($m_sci_Nil$().jk(coll), "PriorityQueue(", ", ", ")");
});
$p.bb = (function(xs, start, len) {
  var srcLen = this.k();
  var destLen = $m_jl_reflect_Array$().R(xs);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((start < 0) ? destLen : ((destLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var copied = ((total < 0) ? 0 : total);
  if ((copied > 0)) {
    $m_s_Array$().dP(this.U.as, 1, xs, start, copied);
  }
  return copied;
});
$p.bX = (function() {
  return "PriorityQueue";
});
$p.aS = (function() {
  return this;
});
$p.aa = (function(elem) {
  return this.or(elem);
});
$p.bq = (function(elems) {
  return this.mk(elems);
});
var $d_scm_PriorityQueue = new $TypeData().i($c_scm_PriorityQueue, "scala.collection.mutable.PriorityQueue", ({
  fW: 1,
  fu: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  F: 1,
  l: 1,
  C: 1,
  D: 1,
  K: 1,
  x: 1,
  E: 1,
  a: 1
}));
/** @constructor */
function $c_sci_AbstractMap() {
}
$p = $c_sci_AbstractMap.prototype = new $h_sc_AbstractMap();
$p.constructor = $c_sci_AbstractMap;
/** @constructor */
function $h_sci_AbstractMap() {
}
$h_sci_AbstractMap.prototype = $p;
$p.aN = (function() {
  return $m_sci_Iterable$();
});
$p.gu = (function(f) {
  return $f_sci_MapOps__transform__F2__sci_MapOps(this, f);
});
$p.gp = (function() {
  return $m_sci_Map$();
});
function $f_sci_IndexedSeq__canEqual__O__Z($thiz, that) {
  return ($is_sci_IndexedSeq(that) ? ($thiz.k() === that.k()) : true);
}
function $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z($thiz, o) {
  if ($is_sci_IndexedSeq(o)) {
    if (($thiz === o)) {
      return true;
    } else {
      var length = $thiz.k();
      var equal = (length === o.k());
      if (equal) {
        var index = 0;
        var a = $thiz.i9();
        var b = o.i9();
        var preferredLength = ((a < b) ? a : b);
        var hi = (length >> 31);
        var hi$1 = (preferredLength >> 31);
        var lo = (preferredLength << 1);
        var hi$2 = (((preferredLength >>> 31) | 0) | (hi$1 << 1));
        if (((hi === hi$2) ? ((length >>> 0) > (lo >>> 0)) : (hi > hi$2))) {
          var maxApplyCompare = preferredLength;
        } else {
          var maxApplyCompare = length;
        }
        while (((index < maxApplyCompare) && equal)) {
          equal = $m_sr_BoxesRunTime$().o($thiz.s(index), o.s(index));
          index = ((1 + index) | 0);
        }
        if (((index < length) && equal)) {
          var thisIt = $thiz.d().eL(index);
          var thatIt = o.d().eL(index);
          while ((equal && thisIt.n())) {
            equal = $m_sr_BoxesRunTime$().o(thisIt.f(), thatIt.f());
          }
        }
      }
      return equal;
    }
  } else {
    return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, o);
  }
}
function $is_sci_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.B)));
}
function $isArrayOf_sci_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.B)));
}
function $isArrayOf_sci_SeqMap$SeqMap1(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fj)));
}
function $isArrayOf_sci_SeqMap$SeqMap2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fk)));
}
function $isArrayOf_sci_SeqMap$SeqMap3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fl)));
}
function $isArrayOf_sci_SeqMap$SeqMap4(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fm)));
}
/** @constructor */
function $c_scm_AbstractSeq() {
}
$p = $c_scm_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_scm_AbstractSeq;
/** @constructor */
function $h_scm_AbstractSeq() {
}
$h_scm_AbstractSeq.prototype = $p;
/** @constructor */
function $c_sci_Map$EmptyMap$() {
}
$p = $c_sci_Map$EmptyMap$.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$EmptyMap$;
/** @constructor */
function $h_sci_Map$EmptyMap$() {
}
$h_sci_Map$EmptyMap$.prototype = $p;
$p.an = (function() {
  return 0;
});
$p.q = (function() {
  return 0;
});
$p.g = (function() {
  return true;
});
$p.oA = (function(key) {
  throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
});
$p.gl = (function(key) {
  return false;
});
$p.cl = (function(key) {
  return $m_s_None$();
});
$p.fu = (function(key, default$1) {
  return default$1.b6();
});
$p.d = (function() {
  return $m_sc_Iterator$().C;
});
$p.fz = (function() {
  return $m_sc_Iterator$().C;
});
$p.l = (function(key) {
  this.oA(key);
});
$p.d8 = (function(key, value) {
  return new $c_sci_Map$Map1(key, value);
});
$p.eQ = (function(key) {
  return this;
});
var $d_sci_Map$EmptyMap$ = new $TypeData().i($c_sci_Map$EmptyMap$, "scala.collection.immutable.Map$EmptyMap$", ({
  eX: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  a: 1
}));
var $n_sci_Map$EmptyMap$;
function $m_sci_Map$EmptyMap$() {
  if ((!$n_sci_Map$EmptyMap$)) {
    $n_sci_Map$EmptyMap$ = new $c_sci_Map$EmptyMap$();
  }
  return $n_sci_Map$EmptyMap$;
}
/** @constructor */
function $c_sci_Map$WithDefault(underlying, defaultValue) {
  this.f3 = null;
  this.iJ = null;
  this.f3 = underlying;
  this.iJ = defaultValue;
}
$p = $c_sci_Map$WithDefault.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$WithDefault;
/** @constructor */
function $h_sci_Map$WithDefault() {
}
$h_sci_Map$WithDefault.prototype = $p;
$p.cl = (function(key) {
  return this.f3.cl(key);
});
$p.mE = (function(key) {
  return this.iJ.l(key);
});
$p.aN = (function() {
  return this.f3.aN();
});
$p.d = (function() {
  return this.f3.d();
});
$p.g = (function() {
  return this.f3.g();
});
$p.gp = (function() {
  return this.f3.gp();
});
$p.q5 = (function(key) {
  return new $c_sci_Map$WithDefault(this.f3.eQ(key), this.iJ);
});
$p.qC = (function(key, value) {
  return new $c_sci_Map$WithDefault(this.f3.d8(key, value), this.iJ);
});
$p.eQ = (function(key) {
  return this.q5(key);
});
$p.d8 = (function(key, value) {
  return this.qC(key, value);
});
var $d_sci_Map$WithDefault = new $TypeData().i($c_sci_Map$WithDefault, "scala.collection.immutable.Map$WithDefault", ({
  f4: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Map$Map1(key1, value1) {
  this.cs = null;
  this.dk = null;
  this.cs = key1;
  this.dk = value1;
}
$p = $c_sci_Map$Map1.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$Map1;
/** @constructor */
function $h_sci_Map$Map1() {
}
$h_sci_Map$Map1.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.an = (function() {
  return 1;
});
$p.q = (function() {
  return 1;
});
$p.g = (function() {
  return false;
});
$p.l = (function(key) {
  if ($m_sr_BoxesRunTime$().o(key, this.cs)) {
    return this.dk;
  } else {
    throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
  }
});
$p.gl = (function(key) {
  return $m_sr_BoxesRunTime$().o(key, this.cs);
});
$p.cl = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.cs) ? new $c_s_Some(this.dk) : $m_s_None$());
});
$p.fu = (function(key, default$1) {
  return ($m_sr_BoxesRunTime$().o(key, this.cs) ? this.dk : default$1.b6());
});
$p.d = (function() {
  return new $c_sc_Iterator$$anon$20($ct_T2__O__O__(new $c_T2(), this.cs, this.dk));
});
$p.fz = (function() {
  return new $c_sc_Iterator$$anon$20(this.dk);
});
$p.gw = (function(key, value) {
  return ($m_sr_BoxesRunTime$().o(key, this.cs) ? new $c_sci_Map$Map1(this.cs, value) : new $c_sci_Map$Map2(this.cs, this.dk, key, value));
});
$p.gs = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.cs) ? $m_sci_Map$EmptyMap$() : this);
});
$p.aX = (function(f) {
  f.l($ct_T2__O__O__(new $c_T2(), this.cs, this.dk));
});
$p.ib = (function(p) {
  return (!(!p.l($ct_T2__O__O__(new $c_T2(), this.cs, this.dk))));
});
$p.gt = (function(f) {
  var walue1 = f.ah(this.cs, this.dk);
  return (Object.is(walue1, this.dk) ? this : new $c_sci_Map$Map1(this.cs, walue1));
});
$p.p = (function() {
  var a = 0;
  var b = 0;
  var c = 1;
  var h = $m_s_util_hashing_MurmurHash3$().dD(this.cs, this.dk);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().eB;
  h = $m_s_util_hashing_MurmurHash3$().e(h, a);
  h = $m_s_util_hashing_MurmurHash3$().e(h, b);
  h = $m_s_util_hashing_MurmurHash3$().eO(h, c);
  return $m_s_util_hashing_MurmurHash3$().L(h, 1);
});
$p.d8 = (function(key, value) {
  return this.gw(key, value);
});
$p.eQ = (function(key) {
  return this.gs(key);
});
$p.gu = (function(f) {
  return this.gt(f);
});
function $isArrayOf_sci_Map$Map1(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bX)));
}
var $d_sci_Map$Map1 = new $TypeData().i($c_sci_Map$Map1, "scala.collection.immutable.Map$Map1", ({
  bX: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  l: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Map$Map2(key1, value1, key2, value2) {
  this.c8 = null;
  this.d0 = null;
  this.c9 = null;
  this.d1 = null;
  this.c8 = key1;
  this.d0 = value1;
  this.c9 = key2;
  this.d1 = value2;
}
$p = $c_sci_Map$Map2.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$Map2;
/** @constructor */
function $h_sci_Map$Map2() {
}
$h_sci_Map$Map2.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.an = (function() {
  return 2;
});
$p.q = (function() {
  return 2;
});
$p.g = (function() {
  return false;
});
$p.l = (function(key) {
  if ($m_sr_BoxesRunTime$().o(key, this.c8)) {
    return this.d0;
  } else if ($m_sr_BoxesRunTime$().o(key, this.c9)) {
    return this.d1;
  } else {
    throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
  }
});
$p.gl = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.c8) || $m_sr_BoxesRunTime$().o(key, this.c9));
});
$p.cl = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.c8) ? new $c_s_Some(this.d0) : ($m_sr_BoxesRunTime$().o(key, this.c9) ? new $c_s_Some(this.d1) : $m_s_None$()));
});
$p.fu = (function(key, default$1) {
  return ($m_sr_BoxesRunTime$().o(key, this.c8) ? this.d0 : ($m_sr_BoxesRunTime$().o(key, this.c9) ? this.d1 : default$1.b6()));
});
$p.d = (function() {
  return new $c_sci_Map$Map2$$anon$1(this);
});
$p.fz = (function() {
  return new $c_sci_Map$Map2$$anon$3(this);
});
$p.gw = (function(key, value) {
  return ($m_sr_BoxesRunTime$().o(key, this.c8) ? new $c_sci_Map$Map2(this.c8, value, this.c9, this.d1) : ($m_sr_BoxesRunTime$().o(key, this.c9) ? new $c_sci_Map$Map2(this.c8, this.d0, this.c9, value) : new $c_sci_Map$Map3(this.c8, this.d0, this.c9, this.d1, key, value)));
});
$p.gs = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.c8) ? new $c_sci_Map$Map1(this.c9, this.d1) : ($m_sr_BoxesRunTime$().o(key, this.c9) ? new $c_sci_Map$Map1(this.c8, this.d0) : this));
});
$p.aX = (function(f) {
  f.l($ct_T2__O__O__(new $c_T2(), this.c8, this.d0));
  f.l($ct_T2__O__O__(new $c_T2(), this.c9, this.d1));
});
$p.ib = (function(p) {
  return ((!(!p.l($ct_T2__O__O__(new $c_T2(), this.c8, this.d0)))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.c9, this.d1)))));
});
$p.gt = (function(f) {
  var walue1 = f.ah(this.c8, this.d0);
  var walue2 = f.ah(this.c9, this.d1);
  return ((Object.is(walue1, this.d0) && Object.is(walue2, this.d1)) ? this : new $c_sci_Map$Map2(this.c8, walue1, this.c9, walue2));
});
$p.p = (function() {
  var a = 0;
  var b = 0;
  var c = 1;
  var h = $m_s_util_hashing_MurmurHash3$().dD(this.c8, this.d0);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.c9, this.d1);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().eB;
  h = $m_s_util_hashing_MurmurHash3$().e(h, a);
  h = $m_s_util_hashing_MurmurHash3$().e(h, b);
  h = $m_s_util_hashing_MurmurHash3$().eO(h, c);
  return $m_s_util_hashing_MurmurHash3$().L(h, 2);
});
$p.d8 = (function(key, value) {
  return this.gw(key, value);
});
$p.eQ = (function(key) {
  return this.gs(key);
});
$p.gu = (function(f) {
  return this.gt(f);
});
function $isArrayOf_sci_Map$Map2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bY)));
}
var $d_sci_Map$Map2 = new $TypeData().i($c_sci_Map$Map2, "scala.collection.immutable.Map$Map2", ({
  bY: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  l: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Map$Map3(key1, value1, key2, value2, key3, value3) {
  this.bH = null;
  this.ct = null;
  this.bI = null;
  this.cu = null;
  this.bJ = null;
  this.cv = null;
  this.bH = key1;
  this.ct = value1;
  this.bI = key2;
  this.cu = value2;
  this.bJ = key3;
  this.cv = value3;
}
$p = $c_sci_Map$Map3.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$Map3;
/** @constructor */
function $h_sci_Map$Map3() {
}
$h_sci_Map$Map3.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.an = (function() {
  return 3;
});
$p.q = (function() {
  return 3;
});
$p.g = (function() {
  return false;
});
$p.l = (function(key) {
  if ($m_sr_BoxesRunTime$().o(key, this.bH)) {
    return this.ct;
  } else if ($m_sr_BoxesRunTime$().o(key, this.bI)) {
    return this.cu;
  } else if ($m_sr_BoxesRunTime$().o(key, this.bJ)) {
    return this.cv;
  } else {
    throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
  }
});
$p.gl = (function(key) {
  return (($m_sr_BoxesRunTime$().o(key, this.bH) || $m_sr_BoxesRunTime$().o(key, this.bI)) || $m_sr_BoxesRunTime$().o(key, this.bJ));
});
$p.cl = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.bH) ? new $c_s_Some(this.ct) : ($m_sr_BoxesRunTime$().o(key, this.bI) ? new $c_s_Some(this.cu) : ($m_sr_BoxesRunTime$().o(key, this.bJ) ? new $c_s_Some(this.cv) : $m_s_None$())));
});
$p.fu = (function(key, default$1) {
  return ($m_sr_BoxesRunTime$().o(key, this.bH) ? this.ct : ($m_sr_BoxesRunTime$().o(key, this.bI) ? this.cu : ($m_sr_BoxesRunTime$().o(key, this.bJ) ? this.cv : default$1.b6())));
});
$p.d = (function() {
  return new $c_sci_Map$Map3$$anon$4(this);
});
$p.fz = (function() {
  return new $c_sci_Map$Map3$$anon$6(this);
});
$p.gw = (function(key, value) {
  return ($m_sr_BoxesRunTime$().o(key, this.bH) ? new $c_sci_Map$Map3(this.bH, value, this.bI, this.cu, this.bJ, this.cv) : ($m_sr_BoxesRunTime$().o(key, this.bI) ? new $c_sci_Map$Map3(this.bH, this.ct, this.bI, value, this.bJ, this.cv) : ($m_sr_BoxesRunTime$().o(key, this.bJ) ? new $c_sci_Map$Map3(this.bH, this.ct, this.bI, this.cu, this.bJ, value) : new $c_sci_Map$Map4(this.bH, this.ct, this.bI, this.cu, this.bJ, this.cv, key, value))));
});
$p.gs = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.bH) ? new $c_sci_Map$Map2(this.bI, this.cu, this.bJ, this.cv) : ($m_sr_BoxesRunTime$().o(key, this.bI) ? new $c_sci_Map$Map2(this.bH, this.ct, this.bJ, this.cv) : ($m_sr_BoxesRunTime$().o(key, this.bJ) ? new $c_sci_Map$Map2(this.bH, this.ct, this.bI, this.cu) : this)));
});
$p.aX = (function(f) {
  f.l($ct_T2__O__O__(new $c_T2(), this.bH, this.ct));
  f.l($ct_T2__O__O__(new $c_T2(), this.bI, this.cu));
  f.l($ct_T2__O__O__(new $c_T2(), this.bJ, this.cv));
});
$p.ib = (function(p) {
  return (((!(!p.l($ct_T2__O__O__(new $c_T2(), this.bH, this.ct)))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.bI, this.cu))))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.bJ, this.cv)))));
});
$p.gt = (function(f) {
  var walue1 = f.ah(this.bH, this.ct);
  var walue2 = f.ah(this.bI, this.cu);
  var walue3 = f.ah(this.bJ, this.cv);
  return (((Object.is(walue1, this.ct) && Object.is(walue2, this.cu)) && Object.is(walue3, this.cv)) ? this : new $c_sci_Map$Map3(this.bH, walue1, this.bI, walue2, this.bJ, walue3));
});
$p.p = (function() {
  var a = 0;
  var b = 0;
  var c = 1;
  var h = $m_s_util_hashing_MurmurHash3$().dD(this.bH, this.ct);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.bI, this.cu);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.bJ, this.cv);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().eB;
  h = $m_s_util_hashing_MurmurHash3$().e(h, a);
  h = $m_s_util_hashing_MurmurHash3$().e(h, b);
  h = $m_s_util_hashing_MurmurHash3$().eO(h, c);
  return $m_s_util_hashing_MurmurHash3$().L(h, 3);
});
$p.d8 = (function(key, value) {
  return this.gw(key, value);
});
$p.eQ = (function(key) {
  return this.gs(key);
});
$p.gu = (function(f) {
  return this.gt(f);
});
function $isArrayOf_sci_Map$Map3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c0)));
}
var $d_sci_Map$Map3 = new $TypeData().i($c_sci_Map$Map3, "scala.collection.immutable.Map$Map3", ({
  c0: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  l: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Map$Map4(key1, value1, key2, value2, key3, value3, key4, value4) {
  this.be = null;
  this.bT = null;
  this.bf = null;
  this.bU = null;
  this.bg = null;
  this.bV = null;
  this.bh = null;
  this.bW = null;
  this.be = key1;
  this.bT = value1;
  this.bf = key2;
  this.bU = value2;
  this.bg = key3;
  this.bV = value3;
  this.bh = key4;
  this.bW = value4;
}
$p = $c_sci_Map$Map4.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_Map$Map4;
/** @constructor */
function $h_sci_Map$Map4() {
}
$h_sci_Map$Map4.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.an = (function() {
  return 4;
});
$p.q = (function() {
  return 4;
});
$p.g = (function() {
  return false;
});
$p.l = (function(key) {
  if ($m_sr_BoxesRunTime$().o(key, this.be)) {
    return this.bT;
  } else if ($m_sr_BoxesRunTime$().o(key, this.bf)) {
    return this.bU;
  } else if ($m_sr_BoxesRunTime$().o(key, this.bg)) {
    return this.bV;
  } else if ($m_sr_BoxesRunTime$().o(key, this.bh)) {
    return this.bW;
  } else {
    throw new $c_ju_NoSuchElementException(("key not found: " + String(key)));
  }
});
$p.gl = (function(key) {
  return ((($m_sr_BoxesRunTime$().o(key, this.be) || $m_sr_BoxesRunTime$().o(key, this.bf)) || $m_sr_BoxesRunTime$().o(key, this.bg)) || $m_sr_BoxesRunTime$().o(key, this.bh));
});
$p.cl = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.be) ? new $c_s_Some(this.bT) : ($m_sr_BoxesRunTime$().o(key, this.bf) ? new $c_s_Some(this.bU) : ($m_sr_BoxesRunTime$().o(key, this.bg) ? new $c_s_Some(this.bV) : ($m_sr_BoxesRunTime$().o(key, this.bh) ? new $c_s_Some(this.bW) : $m_s_None$()))));
});
$p.fu = (function(key, default$1) {
  return ($m_sr_BoxesRunTime$().o(key, this.be) ? this.bT : ($m_sr_BoxesRunTime$().o(key, this.bf) ? this.bU : ($m_sr_BoxesRunTime$().o(key, this.bg) ? this.bV : ($m_sr_BoxesRunTime$().o(key, this.bh) ? this.bW : default$1.b6()))));
});
$p.d = (function() {
  return new $c_sci_Map$Map4$$anon$7(this);
});
$p.fz = (function() {
  return new $c_sci_Map$Map4$$anon$9(this);
});
$p.gw = (function(key, value) {
  return ($m_sr_BoxesRunTime$().o(key, this.be) ? new $c_sci_Map$Map4(this.be, value, this.bf, this.bU, this.bg, this.bV, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bf) ? new $c_sci_Map$Map4(this.be, this.bT, this.bf, value, this.bg, this.bV, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bg) ? new $c_sci_Map$Map4(this.be, this.bT, this.bf, this.bU, this.bg, value, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bh) ? new $c_sci_Map$Map4(this.be, this.bT, this.bf, this.bU, this.bg, this.bV, this.bh, value) : $m_sci_HashMap$().jO.h6(this.be, this.bT).h6(this.bf, this.bU).h6(this.bg, this.bV).h6(this.bh, this.bW).h6(key, value)))));
});
$p.gs = (function(key) {
  return ($m_sr_BoxesRunTime$().o(key, this.be) ? new $c_sci_Map$Map3(this.bf, this.bU, this.bg, this.bV, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bf) ? new $c_sci_Map$Map3(this.be, this.bT, this.bg, this.bV, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bg) ? new $c_sci_Map$Map3(this.be, this.bT, this.bf, this.bU, this.bh, this.bW) : ($m_sr_BoxesRunTime$().o(key, this.bh) ? new $c_sci_Map$Map3(this.be, this.bT, this.bf, this.bU, this.bg, this.bV) : this))));
});
$p.aX = (function(f) {
  f.l($ct_T2__O__O__(new $c_T2(), this.be, this.bT));
  f.l($ct_T2__O__O__(new $c_T2(), this.bf, this.bU));
  f.l($ct_T2__O__O__(new $c_T2(), this.bg, this.bV));
  f.l($ct_T2__O__O__(new $c_T2(), this.bh, this.bW));
});
$p.ib = (function(p) {
  return ((((!(!p.l($ct_T2__O__O__(new $c_T2(), this.be, this.bT)))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.bf, this.bU))))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.bg, this.bV))))) && (!(!p.l($ct_T2__O__O__(new $c_T2(), this.bh, this.bW)))));
});
$p.gt = (function(f) {
  var walue1 = f.ah(this.be, this.bT);
  var walue2 = f.ah(this.bf, this.bU);
  var walue3 = f.ah(this.bg, this.bV);
  var walue4 = f.ah(this.bh, this.bW);
  return ((((Object.is(walue1, this.bT) && Object.is(walue2, this.bU)) && Object.is(walue3, this.bV)) && Object.is(walue4, this.bW)) ? this : new $c_sci_Map$Map4(this.be, walue1, this.bf, walue2, this.bg, walue3, this.bh, walue4));
});
$p.oF = (function(builder) {
  return builder.gj(this.be, this.bT).gj(this.bf, this.bU).gj(this.bg, this.bV).gj(this.bh, this.bW);
});
$p.p = (function() {
  var a = 0;
  var b = 0;
  var c = 1;
  var h = $m_s_util_hashing_MurmurHash3$().dD(this.be, this.bT);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.bf, this.bU);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.bg, this.bV);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().dD(this.bh, this.bW);
  a = ((a + h) | 0);
  b = (b ^ h);
  c = Math.imul(c, (1 | h));
  h = $m_s_util_hashing_MurmurHash3$().eB;
  h = $m_s_util_hashing_MurmurHash3$().e(h, a);
  h = $m_s_util_hashing_MurmurHash3$().e(h, b);
  h = $m_s_util_hashing_MurmurHash3$().eO(h, c);
  return $m_s_util_hashing_MurmurHash3$().L(h, 4);
});
$p.d8 = (function(key, value) {
  return this.gw(key, value);
});
$p.eQ = (function(key) {
  return this.gs(key);
});
$p.gu = (function(f) {
  return this.gt(f);
});
function $isArrayOf_sci_Map$Map4(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c2)));
}
var $d_sci_Map$Map4 = new $TypeData().i($c_sci_Map$Map4, "scala.collection.immutable.Map$Map4", ({
  c2: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  l: 1,
  a: 1
}));
function $is_scm_Map(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.aL)));
}
function $isArrayOf_scm_Map(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aL)));
}
function $ct_sci_LazyList__O__($thiz, lazyState) {
  $thiz.c7 = ((lazyState === $m_sci_LazyList$EmptyMarker$()) ? null : $m_sci_LazyList$Uninitialized$());
  $thiz.e4 = ((lazyState === $m_sci_LazyList$EmptyMarker$()) ? null : lazyState);
  return $thiz;
}
function $ct_sci_LazyList__O__sci_LazyList__($thiz, head, tail) {
  $ct_sci_LazyList__O__($thiz, $m_sci_LazyList$EmptyMarker$());
  $thiz.c7 = head;
  $thiz.e4 = tail;
  return $thiz;
}
function $p_sci_LazyList__initState__V($thiz) {
  if (($thiz.c7 === $m_sci_LazyList$Uninitialized$())) {
    if (($thiz.e4 === $m_sci_LazyList$MidEvaluation$())) {
      throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), "LazyList evaluation depends on its own result (self-reference); see docs for more info");
    }
    var fun = $thiz.e4;
    $thiz.e4 = $m_sci_LazyList$MidEvaluation$();
    try {
      var l = $p_sci_LazyList__evaluated__sci_LazyList(fun.b6());
    } finally {
      $thiz.e4 = fun;
    }
    $thiz.e4 = l.e4;
    $thiz.c7 = l.c7;
  }
}
function $p_sci_LazyList__evaluated__sci_LazyList($thiz) {
  while (true) {
    if (($thiz.c7 !== $m_sci_LazyList$Uninitialized$())) {
      return (($thiz.e4 === null) ? $m_sci_LazyList$().ad : $thiz);
    } else {
      $p_sci_LazyList__initState__V($thiz);
    }
  }
}
function $p_sci_LazyList__addStringNoForce__jl_StringBuilder__T__T__T__jl_StringBuilder($thiz, b, start, sep, end) {
  b.v = (("" + b.v) + start);
  if (($thiz.c7 === $m_sci_LazyList$Uninitialized$())) {
    b.v = (b.v + "<not computed>");
  } else if (($p_sci_LazyList__evaluated__sci_LazyList($thiz) !== $m_sci_LazyList$().ad)) {
    var obj = $thiz.w();
    b.v = (b.v + String(obj));
    var cursor = $thiz;
    var scout = $thiz.bt();
    if ((cursor !== scout)) {
      cursor = scout;
      var this$1 = scout;
      if (((this$1.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this$1) !== $m_sci_LazyList$().ad))) {
        scout = scout.bt();
        while (true) {
          if ((cursor !== scout)) {
            var this$2 = scout;
            var $x_1 = ((this$2.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this$2) !== $m_sci_LazyList$().ad));
          } else {
            var $x_1 = false;
          }
          if ($x_1) {
            var c = cursor;
            b.v = (("" + b.v) + sep);
            var obj$1 = c.w();
            b.v = (b.v + String(obj$1));
            cursor = cursor.bt();
            scout = scout.bt();
            var this$3 = scout;
            if (((this$3.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this$3) !== $m_sci_LazyList$().ad))) {
              scout = scout.bt();
            }
          } else {
            break;
          }
        }
      }
    }
    var this$4 = scout;
    if ((!((this$4.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this$4) !== $m_sci_LazyList$().ad)))) {
      while ((cursor !== scout)) {
        var c$1 = cursor;
        b.v = (("" + b.v) + sep);
        var obj$2 = c$1.w();
        b.v = (b.v + String(obj$2));
        cursor = cursor.bt();
      }
      if ((!(cursor.c7 !== $m_sci_LazyList$Uninitialized$()))) {
        b.v = (("" + b.v) + sep);
        b.v = (b.v + "<not computed>");
      }
    } else {
      if ((cursor !== $thiz)) {
        var runner = $thiz;
        while ((runner !== scout)) {
          runner = runner.bt();
          scout = scout.bt();
        }
        while (true) {
          var ct = cursor.bt();
          if ((ct !== scout)) {
            var c$2 = cursor;
            b.v = (("" + b.v) + sep);
            var obj$3 = c$2.w();
            b.v = (b.v + String(obj$3));
          }
          cursor = ct;
          if ((cursor !== scout)) {
          } else {
            break;
          }
        }
      }
      b.v = (("" + b.v) + sep);
      b.v = (b.v + "<cycle>");
    }
  }
  b.v = (("" + b.v) + end);
  return b;
}
/** @constructor */
function $c_sci_LazyList() {
  this.c7 = null;
  this.e4 = null;
}
$p = $c_sci_LazyList.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_LazyList;
/** @constructor */
function $h_sci_LazyList() {
}
$h_sci_LazyList.prototype = $p;
$p.k = (function() {
  return $f_sc_LinearSeqOps__length__I(this);
});
$p.bs = (function(len) {
  return $f_sc_LinearSeqOps__lengthCompare__I__I(this, len);
});
$p.s = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.fx = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.bd = (function() {
  return "LinearSeq";
});
$p.g = (function() {
  return ($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad);
});
$p.q = (function() {
  return (((this.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) ? 0 : (-1));
});
$p.w = (function() {
  if (($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) {
    throw new $c_ju_NoSuchElementException("head of empty lazy list");
  } else {
    return this.c7;
  }
});
$p.bt = (function() {
  if (($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) {
    throw new $c_jl_UnsupportedOperationException("tail of empty lazy list");
  } else {
    return this.e4;
  }
});
$p.pb = (function() {
  var these = this;
  var those = this;
  if ((!($p_sci_LazyList__evaluated__sci_LazyList(these) === $m_sci_LazyList$().ad))) {
    these = these.bt();
  }
  while ((those !== these)) {
    if (($p_sci_LazyList__evaluated__sci_LazyList(these) === $m_sci_LazyList$().ad)) {
      return this;
    }
    these = these.bt();
    if (($p_sci_LazyList__evaluated__sci_LazyList(these) === $m_sci_LazyList$().ad)) {
      return this;
    }
    these = these.bt();
    if ((these === those)) {
      return this;
    }
    those = those.bt();
  }
  return this;
});
$p.d = (function() {
  return (((this.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) ? $m_sc_Iterator$().C : new $c_sci_LazyList$LazyIterator(this));
});
$p.aX = (function(f) {
  var \u03b4this$tailLocal1 = this;
  while (true) {
    if ((!($p_sci_LazyList__evaluated__sci_LazyList(\u03b4this$tailLocal1) === $m_sci_LazyList$().ad))) {
      f.l(\u03b4this$tailLocal1.w());
      \u03b4this$tailLocal1 = \u03b4this$tailLocal1.bt();
    } else {
      return (void 0);
    }
  }
});
$p.dQ = (function(z, op) {
  var \u03b4this$tailLocal2 = this;
  var z$tailLocal1 = z;
  while (true) {
    if (($p_sci_LazyList__evaluated__sci_LazyList(\u03b4this$tailLocal2) === $m_sci_LazyList$().ad)) {
      return z$tailLocal1;
    } else {
      var \u03b4this$tailLocal2$tmp1 = \u03b4this$tailLocal2.bt();
      var z$tailLocal1$tmp1 = op.ah(z$tailLocal1, \u03b4this$tailLocal2.w());
      \u03b4this$tailLocal2 = \u03b4this$tailLocal2$tmp1;
      z$tailLocal1 = z$tailLocal1$tmp1;
    }
  }
});
$p.bX = (function() {
  return "LazyList";
});
$p.n0 = (function(suffix) {
  $m_sci_LazyList$();
  return $ct_sci_LazyList__O__(new $c_sci_LazyList(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => {
    if (($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) {
      var x1 = suffix.b6();
      if ((x1 instanceof $c_sci_LazyList)) {
        return x1;
      }
      if ((x1.q() === 0)) {
        return $m_sci_LazyList$().ad;
      }
      return $m_sci_LazyList$().kS(x1.d());
    } else {
      $m_sci_LazyList$();
      return $ct_sci_LazyList__O__sci_LazyList__(new $c_sci_LazyList(), this.w(), this.bt().n0(suffix));
    }
  })));
});
$p.ox = (function(suffix) {
  return (((this.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) ? $m_sci_LazyList$().kx(suffix) : this.n0(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => suffix))));
});
$p.ec = (function(f) {
  if (($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) {
    throw new $c_jl_UnsupportedOperationException("empty.reduceLeft");
  } else {
    var reducedRes = this.w();
    var left = this.bt();
    while ((!($p_sci_LazyList__evaluated__sci_LazyList(left) === $m_sci_LazyList$().ad))) {
      reducedRes = f.ah(reducedRes, left.w());
      left = left.bt();
    }
    return reducedRes;
  }
});
$p.oZ = (function(n) {
  return ((n <= 0) ? this : (((this.c7 !== $m_sci_LazyList$Uninitialized$()) && ($p_sci_LazyList__evaluated__sci_LazyList(this) === $m_sci_LazyList$().ad)) ? $m_sci_LazyList$().ad : $m_sci_LazyList$().qe(this, n)));
});
$p.e9 = (function(sb, start, sep, end) {
  this.pb();
  $p_sci_LazyList__addStringNoForce__jl_StringBuilder__T__T__T__jl_StringBuilder(this, sb.cK, start, sep, end);
  return sb;
});
$p.t = (function() {
  return $p_sci_LazyList__addStringNoForce__jl_StringBuilder__T__T__T__jl_StringBuilder(this, $ct_jl_StringBuilder__T__(new $c_jl_StringBuilder(), "LazyList"), "(", ", ", ")").v;
});
$p.aN = (function() {
  return $m_sci_LazyList$();
});
$p.aG = (function() {
  return this.bt();
});
$p.dw = (function(suffix) {
  return this.ox(suffix);
});
$p.kr = (function(n) {
  return this.oZ(n);
});
$p.l = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_LazyList(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bW)));
}
var $d_sci_LazyList = new $TypeData().i($c_sci_LazyList, "scala.collection.immutable.LazyList", ({
  bW: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  ax: 1,
  am: 1,
  aA: 1,
  az: 1,
  a: 1
}));
function $ct_sjsr_WrappedVarArgs__sjs_js_Array__($thiz, array) {
  $thiz.ke = array;
  return $thiz;
}
function $ct_sjsr_WrappedVarArgs__($thiz) {
  $ct_sjsr_WrappedVarArgs__sjs_js_Array__($thiz, []);
  return $thiz;
}
/** @constructor */
function $c_sjsr_WrappedVarArgs() {
  this.ke = null;
}
$p = $c_sjsr_WrappedVarArgs.prototype = new $h_O();
$p.constructor = $c_sjsr_WrappedVarArgs;
/** @constructor */
function $h_sjsr_WrappedVarArgs() {
}
$h_sjsr_WrappedVarArgs.prototype = $p;
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.ia = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.fx = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.i9 = (function() {
  return $m_sci_IndexedSeqDefaults$().lN;
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.m = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.p = (function() {
  return $m_s_util_hashing_MurmurHash3$().kV(this);
});
$p.t = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.gk = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.an = (function() {
  return this.k();
});
$p.kW = (function(otherSize) {
  var x = this.k();
  return ((((x > otherSize) | 0) - ((x < otherSize) | 0)) | 0);
});
$p.g = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.gq = (function() {
  return $m_sjsr_WrappedVarArgs$().X();
});
$p.aX = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.dQ = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.ec = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.bb = (function(dest, start, n) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, dest, start, n);
});
$p.e9 = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.d5 = (function() {
  return $m_sjsr_WrappedVarArgs$();
});
$p.k = (function() {
  return (this.ke.length | 0);
});
$p.s = (function(idx) {
  return this.ke[idx];
});
$p.bX = (function() {
  return "WrappedVarArgs";
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.aN = (function() {
  return $m_sjsr_WrappedVarArgs$();
});
var $d_sjsr_WrappedVarArgs = new $TypeData().i($c_sjsr_WrappedVarArgs, "scala.scalajs.runtime.WrappedVarArgs", ({
  hr: 1,
  B: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  u: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  z: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_sci_HashMap(rootNode) {
  this.b8 = null;
  this.b8 = rootNode;
}
$p = $c_sci_HashMap.prototype = new $h_sci_AbstractMap();
$p.constructor = $c_sci_HashMap;
/** @constructor */
function $h_sci_HashMap() {
}
$h_sci_HashMap.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.n1 = (function(f) {
  return $f_sc_StrictOptimizedMapOps__map__F1__sc_IterableOps(this, f);
});
$p.gp = (function() {
  return $m_sci_HashMap$();
});
$p.q = (function() {
  return this.b8.b7;
});
$p.an = (function() {
  return this.b8.b7;
});
$p.g = (function() {
  return (this.b8.b7 === 0);
});
$p.d = (function() {
  return (this.g() ? $m_sc_Iterator$().C : new $c_sci_MapKeyValueTupleIterator(this.b8));
});
$p.fz = (function() {
  return (this.g() ? $m_sc_Iterator$().C : new $c_sci_MapValueIterator(this.b8));
});
$p.gl = (function(key) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var keyHash = $m_sc_Hashing$().cA(keyUnimprovedHash);
  return this.b8.j8(key, keyUnimprovedHash, keyHash, 0);
});
$p.l = (function(key) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var keyHash = $m_sc_Hashing$().cA(keyUnimprovedHash);
  return this.b8.kl(key, keyUnimprovedHash, keyHash, 0);
});
$p.cl = (function(key) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var keyHash = $m_sc_Hashing$().cA(keyUnimprovedHash);
  return this.b8.je(key, keyUnimprovedHash, keyHash, 0);
});
$p.fu = (function(key, default$1) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var keyHash = $m_sc_Hashing$().cA(keyUnimprovedHash);
  return this.b8.kz(key, keyUnimprovedHash, keyHash, 0, default$1);
});
$p.h6 = (function(key, value) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var newRootNode = this.b8.nu(key, value, keyUnimprovedHash, $m_sc_Hashing$().cA(keyUnimprovedHash), 0, true);
  return ((newRootNode === this.b8) ? this : new $c_sci_HashMap(newRootNode));
});
$p.q4 = (function(key) {
  var keyUnimprovedHash = $m_sr_Statics$().u(key);
  var newRootNode = this.b8.n6(key, keyUnimprovedHash, $m_sc_Hashing$().cA(keyUnimprovedHash), 0);
  return ((newRootNode === this.b8) ? this : new $c_sci_HashMap(newRootNode));
});
$p.aX = (function(f) {
  this.b8.aX(f);
});
$p.dz = (function(f) {
  this.b8.dz(f);
});
$p.m = (function(that) {
  if ((that instanceof $c_sci_HashMap)) {
    if ((this === that)) {
      return true;
    } else {
      var x = this.b8;
      var x$2 = that.b8;
      return ((x === null) ? (x$2 === null) : x.m(x$2));
    }
  } else {
    return $f_sc_Map__equals__O__Z(this, that);
  }
});
$p.p = (function() {
  if (this.g()) {
    return $m_s_util_hashing_MurmurHash3$().iT;
  } else {
    var hashIterator = new $c_sci_MapKeyValueTupleHashIterator(this.b8);
    return $m_s_util_hashing_MurmurHash3$().l0(hashIterator, $m_s_util_hashing_MurmurHash3$().eB);
  }
});
$p.bX = (function() {
  return "HashMap";
});
$p.qB = (function(f) {
  var newRootNode = this.b8.nq(f);
  return ((newRootNode === this.b8) ? this : new $c_sci_HashMap(newRootNode));
});
$p.d8 = (function(key, value) {
  return this.h6(key, value);
});
$p.eQ = (function(key) {
  return this.q4(key);
});
$p.w = (function() {
  return this.d().f();
});
$p.gu = (function(f) {
  return this.qB(f);
});
function $isArrayOf_sci_HashMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bV)));
}
var $d_sci_HashMap = new $TypeData().i($c_sci_HashMap, "scala.collection.immutable.HashMap", ({
  bV: 1,
  an: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  u: 1,
  ap: 1,
  ad: 1,
  l: 1,
  aV: 1,
  fn: 1,
  a: 1,
  I: 1
}));
function $isArrayOf_sci_TreeSeqMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fo)));
}
function $isArrayOf_sci_VectorMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fs)));
}
/** @constructor */
function $c_scm_AbstractBuffer() {
}
$p = $c_scm_AbstractBuffer.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_AbstractBuffer;
/** @constructor */
function $h_scm_AbstractBuffer() {
}
$h_scm_AbstractBuffer.prototype = $p;
$p.bq = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
/** @constructor */
function $c_scm_AbstractMap() {
}
$p = $c_scm_AbstractMap.prototype = new $h_sc_AbstractMap();
$p.constructor = $c_scm_AbstractMap;
/** @constructor */
function $h_scm_AbstractMap() {
}
$h_scm_AbstractMap.prototype = $p;
$p.aN = (function() {
  return $m_scm_Iterable$();
});
$p.bq = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
$p.bj = (function(size) {
});
$p.gp = (function() {
  return $m_scm_Map$();
});
$p.aS = (function() {
  return this;
});
function $isArrayOf_sci_ListMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.eV)));
}
function $ct_sci_NumericRange__O__O__O__Z__s_math_Integral__($thiz, start, end, step, isInclusive, num) {
  $thiz.cy = start;
  $thiz.f6 = end;
  $thiz.dL = step;
  $thiz.hz = isInclusive;
  $thiz.cx = num;
  return $thiz;
}
function $p_sci_NumericRange__locationAfterN__I__O($thiz, n) {
  return new $c_s_math_Integral$IntegralOps($thiz.cx, $thiz.cy).mg(new $c_s_math_Integral$IntegralOps($thiz.cx, $thiz.dL).oa($thiz.cx.bY(n)));
}
/** @constructor */
function $c_sci_NumericRange() {
  this.cy = null;
  this.f6 = null;
  this.dL = null;
  this.hz = false;
  this.cx = null;
  this.jX = 0;
  this.jY = false;
  this.jV = false;
  this.jW = false;
  this.jT = 0;
  this.jU = false;
}
$p = $c_sci_NumericRange.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_NumericRange;
/** @constructor */
function $h_sci_NumericRange() {
}
$h_sci_NumericRange.prototype = $p;
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.ia = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.fx = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.d5 = (function() {
  return $m_sci_IndexedSeq$();
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.d = (function() {
  return new $c_sci_NumericRange$NumericRangeIterator(this, this.cx);
});
$p.k = (function() {
  if ((!this.jY)) {
    this.jX = $m_sci_NumericRange$().oW(this.cy, this.f6, this.dL, this.hz, this.cx);
    this.jY = true;
  }
  return this.jX;
});
$p.g = (function() {
  if ((!this.jW)) {
    this.jV = ((($f_s_math_Ordering__gt__O__O__Z(this.cx, this.cy, this.f6) && $f_s_math_Ordering__gt__O__O__Z(this.cx, this.dL, this.cx.bY(0))) || ($f_s_math_Ordering__lt__O__O__Z(this.cx, this.cy, this.f6) && $f_s_math_Ordering__lt__O__O__Z(this.cx, this.dL, this.cx.bY(0)))) || ($f_s_math_Ordering__equiv__O__O__Z(this.cx, this.cy, this.f6) && (!this.hz)));
    this.jW = true;
  }
  return this.jV;
});
$p.go = (function() {
  return (this.g() ? $m_sci_Nil$().kD() : $p_sci_NumericRange__locationAfterN__I__O(this, ((this.k() - 1) | 0)));
});
$p.w = (function() {
  return (this.g() ? $m_sci_Nil$().kD() : this.cy);
});
$p.s = (function(idx) {
  if (((idx < 0) || (idx >= this.k()))) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (((idx + " is out of bounds (min 0, max ") + ((this.k() - 1) | 0)) + ")"));
  } else {
    return $p_sci_NumericRange__locationAfterN__I__O(this, idx);
  }
});
$p.aX = (function(f) {
  var count = 0;
  var current = this.cy;
  while ((count < this.k())) {
    f.l(current);
    current = new $c_s_math_Integral$IntegralOps(this.cx, current).mg(this.dL);
    count = ((1 + count) | 0);
  }
});
$p.p = (function() {
  if ((!this.jU)) {
    this.jT = $m_s_util_hashing_MurmurHash3$().kV(this);
    this.jU = true;
  }
  return this.jT;
});
$p.i9 = (function() {
  return 2147483647;
});
$p.m = (function(other) {
  return ((other instanceof $c_sci_NumericRange) ? (($f_sci_IndexedSeq__canEqual__O__Z(other, this) && (this.k() === other.k())) && (this.g() || ($m_sr_BoxesRunTime$().o(this.cy, other.cy) && $m_sr_BoxesRunTime$().o(this.go(), other.go())))) : $f_sc_Seq__equals__O__Z(this, other));
});
$p.t = (function() {
  var empty = (this.g() ? "empty " : "");
  var preposition = (this.hz ? "to" : "until");
  var stepped = ($m_sr_BoxesRunTime$().o(this.dL, 1) ? "" : (" by " + String(this.dL)));
  return (((((((empty + "NumericRange ") + String(this.cy)) + " ") + preposition) + " ") + String(this.f6)) + stepped);
});
$p.bX = (function() {
  return "NumericRange";
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.aN = (function() {
  return $m_sci_IndexedSeq$();
});
function $isArrayOf_sci_NumericRange(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c5)));
}
function $p_sci_ArraySeq__appendedAllArraySeq__sci_ArraySeq__sci_ArraySeq($thiz, that) {
  if ($f_sc_SeqOps__isEmpty__Z($thiz)) {
    return that;
  } else if ($f_sc_SeqOps__isEmpty__Z(that)) {
    return $thiz;
  } else {
    var thisIsObj = ($thiz.bu() instanceof $ac_O);
    if ((thisIsObj !== (that.bu() instanceof $ac_O))) {
      return null;
    } else if (thisIsObj) {
      var ax = $thiz.bu();
      var ay = that.bu();
      var len = (($m_jl_reflect_Array$().R(ax) + $m_jl_reflect_Array$().R(ay)) | 0);
      var a = new $ac_O(len);
      var length = $m_jl_reflect_Array$().R(ax);
      ax.r(0, a, 0, length);
      var destPos = $m_jl_reflect_Array$().R(ax);
      var length$1 = $m_jl_reflect_Array$().R(ay);
      ay.r(0, a, destPos, length$1);
      return $m_sci_ArraySeq$().gv(a);
    } else {
      var ax$2 = $thiz.bu();
      var ay$2 = that.bu();
      var len$2 = (($m_jl_reflect_Array$().R(ax$2) + $m_jl_reflect_Array$().R(ay$2)) | 0);
      var a$2 = $thiz.bc().c1(len$2);
      var length$2 = $m_jl_reflect_Array$().R(ax$2);
      ax$2.r(0, a$2, 0, length$2);
      var destPos$1 = $m_jl_reflect_Array$().R(ax$2);
      var length$3 = $m_jl_reflect_Array$().R(ay$2);
      ay$2.r(0, a$2, destPos$1, length$3);
      return $m_sci_ArraySeq$().gv(a$2);
    }
  }
}
function $p_sci_ArraySeq__genericResult$1__sc_IterableOnce__sci_ArraySeq($thiz, suffix$1) {
  var k = suffix$1.q();
  if ((k === 0)) {
    return $thiz;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    capacity = 0;
    size = 0;
    jsElems = [];
    if ((k >= 0)) {
      $m_jl_reflect_Array$().R($thiz.bu());
    }
    var xs$1 = $thiz.bu();
    var length = $m_jl_reflect_Array$().R(xs$1);
    var i = 0;
    while ((i < length)) {
      var elem = $m_sr_ScalaRunTime$().aR(xs$1, i);
      var unboxedElem = ((elem === null) ? $m_scm_ArrayBuilder$().ie($d_O.l()) : elem);
      jsElems.push(unboxedElem);
      i = ((1 + i) | 0);
    }
    var it = suffix$1.d();
    while (it.n()) {
      var elem$1 = it.f();
      var unboxedElem$1 = ((elem$1 === null) ? $m_scm_ArrayBuilder$().ie($d_O.l()) : elem$1);
      jsElems.push(unboxedElem$1);
    }
    return $m_sci_ArraySeq$().gv($m_scm_ArrayBuilder$().jm($d_O.l(), jsElems));
  }
}
/** @constructor */
function $c_sci_ArraySeq() {
}
$p = $c_sci_ArraySeq.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_ArraySeq;
/** @constructor */
function $h_sci_ArraySeq() {
}
$h_sci_ArraySeq.prototype = $p;
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.ia = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.fx = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.gq = (function() {
  return $m_sci_ArraySeq$().ji(this.bc());
});
$p.d5 = (function() {
  return $m_sci_ArraySeq$().jN;
});
$p.pE = (function(f) {
  var a = new $ac_O(this.k());
  var i = 0;
  while ((i < a.a.length)) {
    a.a[i] = f.l(this.s(i));
    i = ((1 + i) | 0);
  }
  return $m_sci_ArraySeq$().gv(a);
});
$p.ow = (function(suffix) {
  if ((suffix instanceof $c_sci_ArraySeq)) {
    var result = $p_sci_ArraySeq__appendedAllArraySeq__sci_ArraySeq__sci_ArraySeq(this, suffix);
    return ((result === null) ? $p_sci_ArraySeq__genericResult$1__sc_IterableOnce__sci_ArraySeq(this, suffix) : result);
  } else {
    return $p_sci_ArraySeq__genericResult$1__sc_IterableOnce__sci_ArraySeq(this, suffix);
  }
});
$p.dQ = (function(z, f) {
  var array = this.bu();
  var b = z;
  var i = 0;
  while ((i < $m_jl_reflect_Array$().R(array))) {
    var a = $m_sr_ScalaRunTime$().aR(array, i);
    b = f.ah(b, a);
    i = ((1 + i) | 0);
  }
  return b;
});
$p.bX = (function() {
  return "ArraySeq";
});
$p.bb = (function(xs, start, len) {
  var srcLen = this.k();
  var destLen = $m_jl_reflect_Array$().R(xs);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((start < 0) ? destLen : ((destLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var copied = ((total < 0) ? 0 : total);
  if ((copied > 0)) {
    $m_s_Array$().dP(this.bu(), 0, xs, start, copied);
  }
  return copied;
});
$p.i9 = (function() {
  return 2147483647;
});
$p.bC = (function(ord) {
  if (($m_jl_reflect_Array$().R(this.bu()) <= 1)) {
    return this;
  } else {
    var original = this.bu();
    var newLength = this.k();
    $m_s_reflect_ManifestFactory$ObjectManifest$();
    if ($d_O.R($objectGetClass(original).P.Q().P)) {
      var a = $m_ju_Arrays$().kp(original, newLength, $d_O.r().l());
    } else {
      var dest = new $ac_O(newLength);
      $m_s_Array$().dP(original, 0, dest, 0, $m_jl_reflect_Array$().R(original));
      var a = dest;
    }
    $m_ju_Arrays$().h4(a, ord);
    return new $c_sci_ArraySeq$ofRef(a);
  }
});
$p.aN = (function() {
  return $m_sci_ArraySeq$().jN;
});
$p.aY = (function(f) {
  return this.pE(f);
});
$p.dw = (function(suffix) {
  return this.ow(suffix);
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a3)));
}
/** @constructor */
function $c_sci_NumericRange$Inclusive(start, end, step, num) {
  this.cy = null;
  this.f6 = null;
  this.dL = null;
  this.hz = false;
  this.cx = null;
  this.jX = 0;
  this.jY = false;
  this.jV = false;
  this.jW = false;
  this.jT = 0;
  this.jU = false;
  this.lS = null;
  this.lS = num;
  $ct_sci_NumericRange__O__O__O__Z__s_math_Integral__(this, start, end, step, true, num);
}
$p = $c_sci_NumericRange$Inclusive.prototype = new $h_sci_NumericRange();
$p.constructor = $c_sci_NumericRange$Inclusive;
/** @constructor */
function $h_sci_NumericRange$Inclusive() {
}
$h_sci_NumericRange$Inclusive.prototype = $p;
$p.oM = (function(start, end, step) {
  $m_sci_NumericRange$();
  return new $c_sci_NumericRange$Inclusive(start, end, step, this.lS);
});
var $d_sci_NumericRange$Inclusive = new $TypeData().i($c_sci_NumericRange$Inclusive, "scala.collection.immutable.NumericRange$Inclusive", ({
  fe: 1,
  c5: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1
}));
function $ct_sci_Vector__AO__($thiz, prefix1) {
  $thiz.c = prefix1;
  return $thiz;
}
/** @constructor */
function $c_sci_Vector() {
  this.c = null;
}
$p = $c_sci_Vector.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_Vector;
/** @constructor */
function $h_sci_Vector() {
}
$h_sci_Vector.prototype = $p;
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.ia = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.fx = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.d5 = (function() {
  return $m_sci_Vector$();
});
$p.k = (function() {
  return ((this instanceof $c_sci_BigVector) ? this.j : this.c.a.length);
});
$p.d = (function() {
  return ((this === $m_sci_Vector0$()) ? $m_sci_Vector$().lU : new $c_sci_NewVectorIterator(this, this.k(), this.dE()));
});
$p.eM = (function(pred, isFlipped) {
  var i = 0;
  var len = this.c.a.length;
  while ((i !== len)) {
    if (((!(!pred.l(this.c.a[i]))) === isFlipped)) {
      var bitmap = 0;
      var j = ((1 + i) | 0);
      while ((j < len)) {
        if (((!(!pred.l(this.c.a[j]))) !== isFlipped)) {
          bitmap = (bitmap | (1 << j));
        }
        j = ((1 + j) | 0);
      }
      var newLen = ((i + $m_jl_Integer$().cb(bitmap)) | 0);
      if ((this instanceof $c_sci_BigVector)) {
        var b = new $c_sci_VectorBuilder();
        var k = 0;
        while ((k < i)) {
          b.gW(this.c.a[k]);
          k = ((1 + k) | 0);
        }
        k = ((1 + i) | 0);
        while ((i !== newLen)) {
          if ((((1 << k) & bitmap) !== 0)) {
            b.gW(this.c.a[k]);
            i = ((1 + i) | 0);
          }
          k = ((1 + k) | 0);
        }
        this.mR(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((pred, isFlipped, b) => ((v$3) => {
          if (((!(!pred.l(v$3))) !== isFlipped)) {
            b.gW(v$3);
          }
        }))(pred, isFlipped, b)));
        return b.eR();
      } else {
        if ((newLen === 0)) {
          return $m_sci_Vector0$();
        }
        var newData = new $ac_O(newLen);
        var src = this.c;
        var length = i;
        src.r(0, newData, 0, length);
        var k$2 = ((1 + i) | 0);
        while ((i !== newLen)) {
          if ((((1 << k$2) & bitmap) !== 0)) {
            newData.a[i] = this.c.a[k$2];
            i = ((1 + i) | 0);
          }
          k$2 = ((1 + k$2) | 0);
        }
        return new $c_sci_Vector1(newData);
      }
    }
    i = ((1 + i) | 0);
  }
  if ((this instanceof $c_sci_BigVector)) {
    var b$2 = new $c_sci_VectorBuilder();
    b$2.pv(this.c);
    this.mR(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((v$3$1) => {
      if (((!(!pred.l(v$3$1))) !== isFlipped)) {
        b$2.gW(v$3$1);
      }
    })));
    return b$2.eR();
  } else {
    return this;
  }
});
$p.hZ = (function(suffix) {
  var k = suffix.q();
  return ((k === 0) ? this : ((k < 0) ? $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix) : this.cP(suffix, k)));
});
$p.cP = (function(suffix, k) {
  if ((k < ((4 + this.dE()) | 0))) {
    var v = new $c_sr_ObjectRef(this);
    if ($is_sci_Iterable(suffix)) {
      suffix.aX(new $c_sr_AbstractFunction1_$$Lambda$7afc3dd0acc1681fb022ef921c83979087aaa919(((x$3) => {
        v.eA = v.eA.ca(x$3);
      })));
    } else {
      var this$3 = suffix.d();
      while (this$3.n()) {
        var x0 = this$3.f();
        v.eA = v.eA.ca(x0);
      }
    }
    return v.eA;
  } else if (((this.k() < ((k >>> 5) | 0)) && (suffix instanceof $c_sci_Vector))) {
    var v$2 = suffix;
    var ri = $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
    while ((ri.bF > 0)) {
      v$2 = v$2.gr(ri.f());
    }
    return v$2;
  } else {
    return (((this.k() < ((k - 64) | 0)) && (suffix instanceof $c_sci_Vector)) ? new $c_sci_VectorBuilder().ou(this.k(), suffix).gi(this).gi(suffix).eR() : new $c_sci_VectorBuilder().mX(this).gi(suffix).eR());
  }
});
$p.bX = (function() {
  return "Vector";
});
$p.bb = (function(xs, start, len) {
  return this.d().bb(xs, start, len);
});
$p.i9 = (function() {
  return $m_sci_Vector$().lT;
});
$p.br = (function(index) {
  return $m_scg_CommonErrors$().fv(index, ((this.k() - 1) | 0));
});
$p.w = (function() {
  if ((this.c.a.length === 0)) {
    throw new $c_ju_NoSuchElementException("empty.head");
  } else {
    return this.c.a[0];
  }
});
$p.aX = (function(f) {
  var c = this.dE();
  var i = 0;
  while ((i < c)) {
    var $x_1 = $m_sci_VectorStatics$();
    var idx = i;
    var c$1 = (((c + ((c >>> 31) | 0)) | 0) >> 1);
    var a = ((idx - c$1) | 0);
    var sign = (a >> 31);
    $x_1.jb(((((((1 + c$1) | 0) - (((a ^ sign) - sign) | 0)) | 0) - 1) | 0), this.dT(i), f);
    i = ((1 + i) | 0);
  }
});
$p.aN = (function() {
  return $m_sci_Vector$();
});
$p.dw = (function(suffix) {
  return this.hZ(suffix);
});
function $isArrayOf_sci_Vector(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ai)));
}
/** @constructor */
function $c_scm_ArraySeq() {
}
$p = $c_scm_ArraySeq.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_ArraySeq;
/** @constructor */
function $h_scm_ArraySeq() {
}
$h_scm_ArraySeq.prototype = $p;
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.q = (function() {
  return this.k();
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.d5 = (function() {
  return $m_scm_ArraySeq$().k8;
});
$p.gq = (function() {
  return $m_scm_ArraySeq$().ji(this.bc());
});
$p.bX = (function() {
  return "ArraySeq";
});
$p.bb = (function(xs, start, len) {
  var srcLen = this.k();
  var destLen = $m_jl_reflect_Array$().R(xs);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((start < 0) ? destLen : ((destLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var copied = ((total < 0) ? 0 : total);
  if ((copied > 0)) {
    $m_s_Array$().dP(this.d4(), 0, xs, start, copied);
  }
  return copied;
});
$p.m = (function(other) {
  if ((other instanceof $c_scm_ArraySeq)) {
    if (($m_jl_reflect_Array$().R(this.d4()) !== $m_jl_reflect_Array$().R(other.d4()))) {
      return false;
    }
  }
  return $f_sc_Seq__equals__O__Z(this, other);
});
$p.qs = (function(ord) {
  return $m_scm_ArraySeq$().kJ($m_sc_ArrayOps$().qt(this.d4(), ord));
});
$p.aN = (function() {
  return $m_scm_ArraySeq$().k8;
});
$p.bR = (function(ord) {
  return this.qs(ord);
});
function $isArrayOf_scm_ArraySeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.a4)));
}
/** @constructor */
function $c_sci_ArraySeq$ofBoolean(unsafeArray) {
  this.dX = null;
  this.dX = unsafeArray;
}
$p = $c_sci_ArraySeq$ofBoolean.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofBoolean;
/** @constructor */
function $h_sci_ArraySeq$ofBoolean() {
}
$h_sci_ArraySeq$ofBoolean.prototype = $p;
$p.k = (function() {
  return this.dX.a.length;
});
$p.i8 = (function(i) {
  return this.dX.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dX, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofBoolean) ? $m_ju_Arrays$().mN(this.dX, that.dX) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((this.dX.a.length <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Boolean$()))) {
    var this$1 = this.dX;
    var a = this$1.i();
    $m_s_util_Sorting$().kY(a, 0, a.a.length, $m_s_math_Ordering$Boolean$());
    return new $c_sci_ArraySeq$ofBoolean(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dX);
});
$p.bu = (function() {
  return this.dX;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$BooleanManifest$();
});
$p.s = (function(i) {
  return this.i8(i);
});
$p.l = (function(v1) {
  return this.i8((v1 | 0));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofBoolean(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bJ)));
}
var $d_sci_ArraySeq$ofBoolean = new $TypeData().i($c_sci_ArraySeq$ofBoolean, "scala.collection.immutable.ArraySeq$ofBoolean", ({
  bJ: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofByte(unsafeArray) {
  this.dY = null;
  this.dY = unsafeArray;
}
$p = $c_sci_ArraySeq$ofByte.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofByte;
/** @constructor */
function $h_sci_ArraySeq$ofByte() {
}
$h_sci_ArraySeq$ofByte.prototype = $p;
$p.k = (function() {
  return this.dY.a.length;
});
$p.i0 = (function(i) {
  return this.dY.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dY, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofByte) ? $m_ju_Arrays$().mJ(this.dY, that.dY) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((this.dY.a.length <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Byte$()))) {
    var this$1 = this.dY;
    var a = this$1.i();
    $m_ju_Arrays$().ng(a);
    return new $c_sci_ArraySeq$ofByte(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dY);
});
$p.bu = (function() {
  return this.dY;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$ByteManifest$();
});
$p.s = (function(i) {
  return this.i0(i);
});
$p.l = (function(v1) {
  return this.i0((v1 | 0));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofByte(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bK)));
}
var $d_sci_ArraySeq$ofByte = new $TypeData().i($c_sci_ArraySeq$ofByte, "scala.collection.immutable.ArraySeq$ofByte", ({
  bK: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofChar(unsafeArray) {
  this.dI = null;
  this.dI = unsafeArray;
}
$p = $c_sci_ArraySeq$ofChar.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofChar;
/** @constructor */
function $h_sci_ArraySeq$ofChar() {
}
$h_sci_ArraySeq$ofChar.prototype = $p;
$p.k = (function() {
  return this.dI.a.length;
});
$p.i1 = (function(i) {
  return this.dI.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dI, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofChar) ? $m_ju_Arrays$().mK(this.dI, that.dI) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((this.dI.a.length <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Char$()))) {
    var this$1 = this.dI;
    var a = this$1.i();
    $m_ju_Arrays$().nh(a);
    return new $c_sci_ArraySeq$ofChar(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dI);
});
$p.e9 = (function(sb, start, sep, end) {
  return new $c_scm_ArraySeq$ofChar(this.dI).e9(sb, start, sep, end);
});
$p.bu = (function() {
  return this.dI;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$CharManifest$();
});
$p.s = (function(i) {
  return $bC(this.i1(i));
});
$p.l = (function(v1) {
  return $bC(this.i1((v1 | 0)));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofChar(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bL)));
}
var $d_sci_ArraySeq$ofChar = new $TypeData().i($c_sci_ArraySeq$ofChar, "scala.collection.immutable.ArraySeq$ofChar", ({
  bL: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofDouble(unsafeArray) {
  this.f0 = null;
  this.f0 = unsafeArray;
}
$p = $c_sci_ArraySeq$ofDouble.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofDouble;
/** @constructor */
function $h_sci_ArraySeq$ofDouble() {
}
$h_sci_ArraySeq$ofDouble.prototype = $p;
$p.k = (function() {
  return this.f0.a.length;
});
$p.i2 = (function(i) {
  return this.f0.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.f0, this$1.b5);
});
$p.m = (function(that) {
  if ((that instanceof $c_sci_ArraySeq$ofDouble)) {
    var array = this.f0;
    var thatArray = that.f0;
    if ((array === thatArray)) {
      return true;
    } else if ((array.a.length === thatArray.a.length)) {
      var i = 0;
      while (((i < array.a.length) && (array.a[i] === thatArray.a[i]))) {
        i = ((1 + i) | 0);
      }
      return (i >= array.a.length);
    } else {
      return false;
    }
  } else {
    return $f_sc_Seq__equals__O__Z(this, that);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.f0);
});
$p.bu = (function() {
  return this.f0;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$DoubleManifest$();
});
$p.s = (function(i) {
  return this.i2(i);
});
$p.l = (function(v1) {
  return this.i2((v1 | 0));
});
function $isArrayOf_sci_ArraySeq$ofDouble(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bM)));
}
var $d_sci_ArraySeq$ofDouble = new $TypeData().i($c_sci_ArraySeq$ofDouble, "scala.collection.immutable.ArraySeq$ofDouble", ({
  bM: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofFloat(unsafeArray) {
  this.f1 = null;
  this.f1 = unsafeArray;
}
$p = $c_sci_ArraySeq$ofFloat.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofFloat;
/** @constructor */
function $h_sci_ArraySeq$ofFloat() {
}
$h_sci_ArraySeq$ofFloat.prototype = $p;
$p.k = (function() {
  return this.f1.a.length;
});
$p.i3 = (function(i) {
  return this.f1.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.f1, this$1.b5);
});
$p.m = (function(that) {
  if ((that instanceof $c_sci_ArraySeq$ofFloat)) {
    var array = this.f1;
    var thatArray = that.f1;
    if ((array === thatArray)) {
      return true;
    } else if ((array.a.length === thatArray.a.length)) {
      var i = 0;
      while (((i < array.a.length) && (array.a[i] === thatArray.a[i]))) {
        i = ((1 + i) | 0);
      }
      return (i >= array.a.length);
    } else {
      return false;
    }
  } else {
    return $f_sc_Seq__equals__O__Z(this, that);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.f1);
});
$p.bu = (function() {
  return this.f1;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$FloatManifest$();
});
$p.s = (function(i) {
  return this.i3(i);
});
$p.l = (function(v1) {
  return this.i3((v1 | 0));
});
function $isArrayOf_sci_ArraySeq$ofFloat(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bN)));
}
var $d_sci_ArraySeq$ofFloat = new $TypeData().i($c_sci_ArraySeq$ofFloat, "scala.collection.immutable.ArraySeq$ofFloat", ({
  bN: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofInt(unsafeArray) {
  this.dZ = null;
  this.dZ = unsafeArray;
}
$p = $c_sci_ArraySeq$ofInt.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofInt;
/** @constructor */
function $h_sci_ArraySeq$ofInt() {
}
$h_sci_ArraySeq$ofInt.prototype = $p;
$p.k = (function() {
  return this.dZ.a.length;
});
$p.i4 = (function(i) {
  return this.dZ.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dZ, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofInt) ? $m_ju_Arrays$().ks(this.dZ, that.dZ) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((this.dZ.a.length <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Int$()))) {
    var this$1 = this.dZ;
    var a = this$1.i();
    $m_ju_Arrays$().ni(a);
    return new $c_sci_ArraySeq$ofInt(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dZ);
});
$p.bu = (function() {
  return this.dZ;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$IntManifest$();
});
$p.s = (function(i) {
  return this.i4(i);
});
$p.l = (function(v1) {
  return this.i4((v1 | 0));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofInt(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bO)));
}
var $d_sci_ArraySeq$ofInt = new $TypeData().i($c_sci_ArraySeq$ofInt, "scala.collection.immutable.ArraySeq$ofInt", ({
  bO: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofLong(unsafeArray) {
  this.e0 = null;
  this.e0 = unsafeArray;
}
$p = $c_sci_ArraySeq$ofLong.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofLong;
/** @constructor */
function $h_sci_ArraySeq$ofLong() {
}
$h_sci_ArraySeq$ofLong.prototype = $p;
$p.k = (function() {
  return ((this.e0.a.length >>> 1) | 0);
});
$p.i5 = (function(i) {
  var $x_1 = this.e0.a;
  var $x_2 = (i << 1);
  return $bL($x_1[$x_2], $x_1[(($x_2 + 1) | 0)]);
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.e0, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofLong) ? $m_ju_Arrays$().mL(this.e0, that.e0) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((((this.e0.a.length >>> 1) | 0) <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Long$()))) {
    var this$1 = this.e0;
    var a = this$1.i();
    $m_ju_Arrays$().nj(a);
    return new $c_sci_ArraySeq$ofLong(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.e0);
});
$p.bu = (function() {
  return this.e0;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$LongManifest$();
});
$p.s = (function(i) {
  return this.i5(i);
});
$p.l = (function(v1) {
  return this.i5((v1 | 0));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofLong(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bP)));
}
var $d_sci_ArraySeq$ofLong = new $TypeData().i($c_sci_ArraySeq$ofLong, "scala.collection.immutable.ArraySeq$ofLong", ({
  bP: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofRef(unsafeArray) {
  this.dj = null;
  this.dj = unsafeArray;
}
$p = $c_sci_ArraySeq$ofRef.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofRef;
/** @constructor */
function $h_sci_ArraySeq$ofRef() {
}
$h_sci_ArraySeq$ofRef.prototype = $p;
$p.bc = (function() {
  return $m_s_reflect_ClassTag$().kk($objectGetClass(this.dj).P.Q());
});
$p.k = (function() {
  return this.dj.a.length;
});
$p.s = (function(i) {
  return this.dj.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dj, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofRef) ? $m_s_Array$().mO(this.dj, that.dj) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.nl = (function(ord) {
  if ((this.dj.a.length <= 1)) {
    return this;
  } else {
    var this$1 = this.dj;
    var a = this$1.i();
    $m_ju_Arrays$().h4(a, ord);
    return new $c_sci_ArraySeq$ofRef(a);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dj);
});
$p.bu = (function() {
  return this.dj;
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.bC = (function(ord) {
  return this.nl(ord);
});
$p.bR = (function(ord) {
  return this.nl(ord);
});
function $isArrayOf_sci_ArraySeq$ofRef(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bQ)));
}
var $d_sci_ArraySeq$ofRef = new $TypeData().i($c_sci_ArraySeq$ofRef, "scala.collection.immutable.ArraySeq$ofRef", ({
  bQ: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofShort(unsafeArray) {
  this.e1 = null;
  this.e1 = unsafeArray;
}
$p = $c_sci_ArraySeq$ofShort.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofShort;
/** @constructor */
function $h_sci_ArraySeq$ofShort() {
}
$h_sci_ArraySeq$ofShort.prototype = $p;
$p.k = (function() {
  return this.e1.a.length;
});
$p.i6 = (function(i) {
  return this.e1.a[i];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.e1, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofShort) ? $m_ju_Arrays$().mM(this.e1, that.e1) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.bC = (function(ord) {
  if ((this.e1.a.length <= 1)) {
    return this;
  } else if ((ord === ($m_s_math_Ordering$(), $m_s_math_Ordering$Short$()))) {
    var this$1 = this.e1;
    var a = this$1.i();
    $m_ju_Arrays$().nk(a);
    return new $c_sci_ArraySeq$ofShort(a);
  } else {
    return $c_sci_ArraySeq.prototype.bC.call(this, ord);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.e1);
});
$p.bu = (function() {
  return this.e1;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$ShortManifest$();
});
$p.s = (function(i) {
  return this.i6(i);
});
$p.l = (function(v1) {
  return this.i6((v1 | 0));
});
$p.bR = (function(ord) {
  return this.bC(ord);
});
function $isArrayOf_sci_ArraySeq$ofShort(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bR)));
}
var $d_sci_ArraySeq$ofShort = new $TypeData().i($c_sci_ArraySeq$ofShort, "scala.collection.immutable.ArraySeq$ofShort", ({
  bR: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofUnit(unsafeArray) {
  this.fT = null;
  this.fT = unsafeArray;
}
$p = $c_sci_ArraySeq$ofUnit.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofUnit;
/** @constructor */
function $h_sci_ArraySeq$ofUnit() {
}
$h_sci_ArraySeq$ofUnit.prototype = $p;
$p.k = (function() {
  return this.fT.a.length;
});
$p.i7 = (function(i) {
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.fT, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofUnit) ? (this.fT.a.length === that.fT.a.length) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.fT);
});
$p.bu = (function() {
  return this.fT;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$UnitManifest$();
});
$p.s = (function(i) {
  this.i7(i);
});
$p.l = (function(v1) {
  this.i7((v1 | 0));
});
function $isArrayOf_sci_ArraySeq$ofUnit(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bS)));
}
var $d_sci_ArraySeq$ofUnit = new $TypeData().i($c_sci_ArraySeq$ofUnit, "scala.collection.immutable.ArraySeq$ofUnit", ({
  bS: 1,
  a3: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a8: 1,
  a: 1
}));
function $p_sci_List__loop$2__I__I__sci_List__I($thiz, len$1, i, xs) {
  var xs$tailLocal1 = xs;
  var i$tailLocal1 = i;
  while (true) {
    if ((i$tailLocal1 === len$1)) {
      return ((!xs$tailLocal1.g()) | 0);
    } else {
      if ((!xs$tailLocal1.g())) {
        var i$tailLocal1$tmp1 = ((1 + i$tailLocal1) | 0);
        var xs$tailLocal1$tmp1 = xs$tailLocal1.aG();
        i$tailLocal1 = i$tailLocal1$tmp1;
        xs$tailLocal1 = xs$tailLocal1$tmp1;
        continue;
      }
      return (-1);
    }
  }
}
function $p_sci_List__listEq$1__sci_List__sci_List__Z($thiz, a, b) {
  var b$tailLocal1 = b;
  var a$tailLocal1 = a;
  while (true) {
    if ((a$tailLocal1 === b$tailLocal1)) {
      return true;
    } else {
      var aEmpty = a$tailLocal1.g();
      var bEmpty = b$tailLocal1.g();
      if (((!(aEmpty || bEmpty)) && $m_sr_BoxesRunTime$().o(a$tailLocal1.w(), b$tailLocal1.w()))) {
        var a$tailLocal1$tmp1 = a$tailLocal1.aG();
        var b$tailLocal1$tmp1 = b$tailLocal1.aG();
        a$tailLocal1 = a$tailLocal1$tmp1;
        b$tailLocal1 = b$tailLocal1$tmp1;
        continue;
      }
      return (aEmpty && bEmpty);
    }
  }
}
/** @constructor */
function $c_sci_List() {
}
$p = $c_sci_List.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_List;
/** @constructor */
function $h_sci_List() {
}
$h_sci_List.prototype = $p;
$p.s = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.dQ = (function(z, op) {
  return $f_sc_LinearSeqOps__foldLeft__O__F2__O(this, z, op);
});
$p.fx = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.bd = (function() {
  return "LinearSeq";
});
$p.d = (function() {
  return new $c_sc_StrictOptimizedLinearSeqOps$$anon$1(this);
});
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.d5 = (function() {
  return $m_sci_List$();
});
$p.mf = (function(prefix) {
  if (this.g()) {
    return prefix;
  } else if (prefix.g()) {
    return this;
  } else {
    var result = new $c_sci_$colon$colon(prefix.w(), this);
    var curr = result;
    var that = prefix.aG();
    while ((!that.g())) {
      var temp = new $c_sci_$colon$colon(that.w(), this);
      curr.el = temp;
      curr = temp;
      that = that.aG();
    }
    return result;
  }
});
$p.na = (function(prefix) {
  var these = this;
  var pres = prefix;
  while ((!pres.g())) {
    these = new $c_sci_$colon$colon(pres.w(), these);
    pres = pres.aG();
  }
  return these;
});
$p.g = (function() {
  return (this === $m_sci_Nil$());
});
$p.jk = (function(prefix) {
  if ((prefix instanceof $c_sci_List)) {
    return this.mf(prefix);
  }
  if ((prefix.q() === 0)) {
    return this;
  }
  if ((prefix instanceof $c_scm_ListBuffer)) {
    if (this.g()) {
      return prefix.np();
    }
  }
  var iter = prefix.d();
  if (iter.n()) {
    var result = new $c_sci_$colon$colon(iter.f(), this);
    var curr = result;
    while (iter.n()) {
      var temp = new $c_sci_$colon$colon(iter.f(), this);
      curr.el = temp;
      curr = temp;
    }
    return result;
  } else {
    return this;
  }
});
$p.mn = (function(suffix) {
  return ((suffix instanceof $c_sci_List) ? suffix.mf(this) : $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix));
});
$p.pF = (function(f) {
  if ((this === $m_sci_Nil$())) {
    var $x_1 = $m_sci_Nil$();
  } else {
    var h = new $c_sci_$colon$colon(f.l(this.w()), $m_sci_Nil$());
    var t = h;
    var rest = this.aG();
    while ((rest !== $m_sci_Nil$())) {
      var nx = new $c_sci_$colon$colon(f.l(rest.w()), $m_sci_Nil$());
      t.el = nx;
      t = nx;
      rest = rest.aG();
    }
    var $x_1 = h;
  }
  return $x_1;
});
$p.aX = (function(f) {
  var these = this;
  while ((!these.g())) {
    f.l(these.w());
    these = these.aG();
  }
});
$p.n9 = (function() {
  var result = $m_sci_Nil$();
  var these = this;
  while ((!these.g())) {
    result = new $c_sci_$colon$colon(these.w(), result);
    these = these.aG();
  }
  return result;
});
$p.k = (function() {
  var these = this;
  var len = 0;
  while ((!these.g())) {
    len = ((1 + len) | 0);
    these = these.aG();
  }
  return len;
});
$p.bs = (function(len) {
  return ((len < 0) ? 1 : $p_sci_List__loop$2__I__I__sci_List__I(this, len, 0, this));
});
$p.go = (function() {
  if (this.g()) {
    throw new $c_ju_NoSuchElementException("List.last");
  } else {
    var these = this;
    var scout = this.aG();
    while ((!scout.g())) {
      these = scout;
      scout = scout.aG();
    }
    return these.w();
  }
});
$p.bX = (function() {
  return "List";
});
$p.m = (function(o) {
  return ((o instanceof $c_sci_List) ? $p_sci_List__listEq$1__sci_List__sci_List__Z(this, this, o) : $f_sc_Seq__equals__O__Z(this, o));
});
$p.aN = (function() {
  return $m_sci_List$();
});
$p.dw = (function(suffix) {
  return this.mn(suffix);
});
$p.aY = (function(f) {
  return this.pF(f);
});
$p.kr = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
$p.l = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aX)));
}
function $ct_sci_Queue__sci_List__sci_List__($thiz, in$1, out) {
  $thiz.bv = in$1;
  $thiz.d2 = out;
  return $thiz;
}
function $p_sci_Queue__indexOutOfRange$1__I__E($thiz, n$1) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n$1));
}
/** @constructor */
function $c_sci_Queue() {
  this.bv = null;
  this.d2 = null;
}
$p = $c_sci_Queue.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_Queue;
/** @constructor */
function $h_sci_Queue() {
}
$h_sci_Queue.prototype = $p;
$p.bs = (function(len) {
  return $f_sc_LinearSeqOps__lengthCompare__I__I(this, len);
});
$p.aX = (function(f) {
  $f_sc_LinearSeqOps__foreach__F1__V(this, f);
});
$p.dQ = (function(z, op) {
  return $f_sc_LinearSeqOps__foldLeft__O__F2__O(this, z, op);
});
$p.fx = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.bd = (function() {
  return "LinearSeq";
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.bR = (function(ord) {
  return $f_sc_SeqOps__sorted__s_math_Ordering__O(this, ord);
});
$p.d5 = (function() {
  return $m_sci_Queue$();
});
$p.s = (function(n) {
  var index = 0;
  var curr = this.d2;
  while (((index < n) && (!curr.g()))) {
    index = ((1 + index) | 0);
    curr = curr.aG();
  }
  if ((index === n)) {
    return ((!curr.g()) ? curr.w() : ((!this.bv.g()) ? this.bv.go() : $p_sci_Queue__indexOutOfRange$1__I__E(this, n)));
  } else {
    var indexFromBack = ((n - index) | 0);
    var inLength = this.bv.k();
    return ((indexFromBack >= inLength) ? $p_sci_Queue__indexOutOfRange$1__I__E(this, n) : $f_sc_LinearSeqOps__apply__I__O(this.bv, ((((inLength - indexFromBack) | 0) - 1) | 0)));
  }
});
$p.d = (function() {
  return this.d2.d().eK(new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.bv.n9())));
});
$p.g = (function() {
  return (this.bv.g() && this.d2.g());
});
$p.w = (function() {
  if ((!this.d2.g())) {
    return this.d2.w();
  } else if ((!this.bv.g())) {
    return this.bv.go();
  } else {
    throw new $c_ju_NoSuchElementException("head on empty queue");
  }
});
$p.no = (function() {
  if ((!this.d2.g())) {
    return $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), this.bv, this.d2.aG());
  } else if ((!this.bv.g())) {
    return $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), $m_sci_Nil$(), this.bv.n9().aG());
  } else {
    throw new $c_ju_NoSuchElementException("tail on empty queue");
  }
});
$p.bX = (function() {
  return "Queue";
});
$p.k = (function() {
  return ((this.bv.k() + this.d2.k()) | 0);
});
$p.mo = (function(that) {
  if ((that instanceof $c_sci_Queue)) {
    var newIn = that.bv.mn(this.bv.na(that.d2));
  } else if ((that instanceof $c_sci_List)) {
    var newIn = this.bv.na(that);
  } else {
    var result = this.bv;
    var iter = that.d();
    while (iter.n()) {
      result = new $c_sci_$colon$colon(iter.f(), result);
    }
    var newIn = result;
  }
  return ((newIn === this.bv) ? this : $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), newIn, this.d2));
});
$p.mI = (function(elem) {
  return $ct_sci_Queue__sci_List__sci_List__(new $c_sci_Queue(), new $c_sci_$colon$colon(elem, this.bv), this.d2);
});
$p.t = (function() {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(this, "Queue(", ", ", ")");
});
$p.aN = (function() {
  return $m_sci_Queue$();
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.aG = (function() {
  return this.no();
});
$p.dw = (function(suffix) {
  return this.mo(suffix);
});
$p.kr = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
function $isArrayOf_sci_Queue(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aZ)));
}
var $d_sci_Queue = new $TypeData().i($c_sci_Queue, "scala.collection.immutable.Queue", ({
  aZ: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  ax: 1,
  am: 1,
  aA: 1,
  az: 1,
  l: 1,
  p: 1,
  aJ: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_VectorImpl() {
  this.c = null;
}
$p = $c_sci_VectorImpl.prototype = new $h_sci_Vector();
$p.constructor = $c_sci_VectorImpl;
/** @constructor */
function $h_sci_VectorImpl() {
}
$h_sci_VectorImpl.prototype = $p;
/** @constructor */
function $c_scm_ArraySeq$ofBoolean(array) {
  this.f7 = null;
  this.f7 = array;
}
$p = $c_scm_ArraySeq$ofBoolean.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofBoolean;
/** @constructor */
function $h_scm_ArraySeq$ofBoolean() {
}
$h_scm_ArraySeq$ofBoolean.prototype = $p;
$p.k = (function() {
  return this.f7.a.length;
});
$p.i8 = (function(index) {
  return this.f7.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.f7, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofBoolean) ? $m_ju_Arrays$().mN(this.f7, that.f7) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.f7);
});
$p.d4 = (function() {
  return this.f7;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$BooleanManifest$();
});
$p.s = (function(i) {
  return this.i8(i);
});
$p.l = (function(v1) {
  return this.i8((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofBoolean(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cf)));
}
var $d_scm_ArraySeq$ofBoolean = new $TypeData().i($c_scm_ArraySeq$ofBoolean, "scala.collection.mutable.ArraySeq$ofBoolean", ({
  cf: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofByte(array) {
  this.f8 = null;
  this.f8 = array;
}
$p = $c_scm_ArraySeq$ofByte.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofByte;
/** @constructor */
function $h_scm_ArraySeq$ofByte() {
}
$h_scm_ArraySeq$ofByte.prototype = $p;
$p.k = (function() {
  return this.f8.a.length;
});
$p.i0 = (function(index) {
  return this.f8.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.f8, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofByte) ? $m_ju_Arrays$().mJ(this.f8, that.f8) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.f8);
});
$p.d4 = (function() {
  return this.f8;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$ByteManifest$();
});
$p.s = (function(i) {
  return this.i0(i);
});
$p.l = (function(v1) {
  return this.i0((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofByte(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cg)));
}
var $d_scm_ArraySeq$ofByte = new $TypeData().i($c_scm_ArraySeq$ofByte, "scala.collection.mutable.ArraySeq$ofByte", ({
  cg: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofChar(array) {
  this.dl = null;
  this.dl = array;
}
$p = $c_scm_ArraySeq$ofChar.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofChar;
/** @constructor */
function $h_scm_ArraySeq$ofChar() {
}
$h_scm_ArraySeq$ofChar.prototype = $p;
$p.k = (function() {
  return this.dl.a.length;
});
$p.i1 = (function(index) {
  return this.dl.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dl, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofChar) ? $m_ju_Arrays$().mK(this.dl, that.dl) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dl);
});
$p.e9 = (function(sb, start, sep, end) {
  var jsb = sb.cK;
  if ((start.length !== 0)) {
    jsb.v = (("" + jsb.v) + start);
  }
  var len = this.dl.a.length;
  if ((len !== 0)) {
    if ((sep === "")) {
      jsb.ov(this.dl);
    } else {
      jsb.k();
      var c = this.dl.a[0];
      var str = $cToS(c);
      jsb.v = (jsb.v + str);
      var i = 1;
      while ((i < len)) {
        jsb.v = (("" + jsb.v) + sep);
        var c$1 = this.dl.a[i];
        var str$1 = $cToS(c$1);
        jsb.v = (jsb.v + str$1);
        i = ((1 + i) | 0);
      }
    }
  }
  if ((end.length !== 0)) {
    jsb.v = (("" + jsb.v) + end);
  }
  return sb;
});
$p.d4 = (function() {
  return this.dl;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$CharManifest$();
});
$p.s = (function(i) {
  return $bC(this.i1(i));
});
$p.l = (function(v1) {
  return $bC(this.i1((v1 | 0)));
});
function $isArrayOf_scm_ArraySeq$ofChar(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ch)));
}
var $d_scm_ArraySeq$ofChar = new $TypeData().i($c_scm_ArraySeq$ofChar, "scala.collection.mutable.ArraySeq$ofChar", ({
  ch: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofDouble(array) {
  this.dm = null;
  this.dm = array;
}
$p = $c_scm_ArraySeq$ofDouble.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofDouble;
/** @constructor */
function $h_scm_ArraySeq$ofDouble() {
}
$h_scm_ArraySeq$ofDouble.prototype = $p;
$p.k = (function() {
  return this.dm.a.length;
});
$p.i2 = (function(index) {
  return this.dm.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dm, this$1.b5);
});
$p.m = (function(that) {
  if ((that instanceof $c_scm_ArraySeq$ofDouble)) {
    var thatArray = that.dm;
    if ((this.dm === thatArray)) {
      return true;
    } else if ((this.dm.a.length === thatArray.a.length)) {
      var i = 0;
      while (((i < this.dm.a.length) && (this.dm.a[i] === thatArray.a[i]))) {
        i = ((1 + i) | 0);
      }
      return (i >= this.dm.a.length);
    } else {
      return false;
    }
  } else {
    return $c_scm_ArraySeq.prototype.m.call(this, that);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dm);
});
$p.d4 = (function() {
  return this.dm;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$DoubleManifest$();
});
$p.s = (function(i) {
  return this.i2(i);
});
$p.l = (function(v1) {
  return this.i2((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofDouble(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ci)));
}
var $d_scm_ArraySeq$ofDouble = new $TypeData().i($c_scm_ArraySeq$ofDouble, "scala.collection.mutable.ArraySeq$ofDouble", ({
  ci: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofFloat(array) {
  this.dn = null;
  this.dn = array;
}
$p = $c_scm_ArraySeq$ofFloat.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofFloat;
/** @constructor */
function $h_scm_ArraySeq$ofFloat() {
}
$h_scm_ArraySeq$ofFloat.prototype = $p;
$p.k = (function() {
  return this.dn.a.length;
});
$p.i3 = (function(index) {
  return this.dn.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.dn, this$1.b5);
});
$p.m = (function(that) {
  if ((that instanceof $c_scm_ArraySeq$ofFloat)) {
    var thatArray = that.dn;
    if ((this.dn === thatArray)) {
      return true;
    } else if ((this.dn.a.length === thatArray.a.length)) {
      var i = 0;
      while (((i < this.dn.a.length) && (this.dn.a[i] === thatArray.a[i]))) {
        i = ((1 + i) | 0);
      }
      return (i >= this.dn.a.length);
    } else {
      return false;
    }
  } else {
    return $c_scm_ArraySeq.prototype.m.call(this, that);
  }
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.dn);
});
$p.d4 = (function() {
  return this.dn;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$FloatManifest$();
});
$p.s = (function(i) {
  return this.i3(i);
});
$p.l = (function(v1) {
  return this.i3((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofFloat(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cj)));
}
var $d_scm_ArraySeq$ofFloat = new $TypeData().i($c_scm_ArraySeq$ofFloat, "scala.collection.mutable.ArraySeq$ofFloat", ({
  cj: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofInt(array) {
  this.f9 = null;
  this.f9 = array;
}
$p = $c_scm_ArraySeq$ofInt.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofInt;
/** @constructor */
function $h_scm_ArraySeq$ofInt() {
}
$h_scm_ArraySeq$ofInt.prototype = $p;
$p.k = (function() {
  return this.f9.a.length;
});
$p.i4 = (function(index) {
  return this.f9.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.f9, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofInt) ? $m_ju_Arrays$().ks(this.f9, that.f9) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.f9);
});
$p.d4 = (function() {
  return this.f9;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$IntManifest$();
});
$p.s = (function(i) {
  return this.i4(i);
});
$p.l = (function(v1) {
  return this.i4((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofInt(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ck)));
}
var $d_scm_ArraySeq$ofInt = new $TypeData().i($c_scm_ArraySeq$ofInt, "scala.collection.mutable.ArraySeq$ofInt", ({
  ck: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofLong(array) {
  this.fa = null;
  this.fa = array;
}
$p = $c_scm_ArraySeq$ofLong.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofLong;
/** @constructor */
function $h_scm_ArraySeq$ofLong() {
}
$h_scm_ArraySeq$ofLong.prototype = $p;
$p.k = (function() {
  return ((this.fa.a.length >>> 1) | 0);
});
$p.i5 = (function(index) {
  var $x_1 = this.fa.a;
  var $x_2 = (index << 1);
  return $bL($x_1[$x_2], $x_1[(($x_2 + 1) | 0)]);
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.fa, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofLong) ? $m_ju_Arrays$().mL(this.fa, that.fa) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.fa);
});
$p.d4 = (function() {
  return this.fa;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$LongManifest$();
});
$p.s = (function(i) {
  return this.i5(i);
});
$p.l = (function(v1) {
  return this.i5((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofLong(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cl)));
}
var $d_scm_ArraySeq$ofLong = new $TypeData().i($c_scm_ArraySeq$ofLong, "scala.collection.mutable.ArraySeq$ofLong", ({
  cl: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofRef(array) {
  this.ev = null;
  this.ev = array;
}
$p = $c_scm_ArraySeq$ofRef.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofRef;
/** @constructor */
function $h_scm_ArraySeq$ofRef() {
}
$h_scm_ArraySeq$ofRef.prototype = $p;
$p.bc = (function() {
  return $m_s_reflect_ClassTag$().kk($objectGetClass(this.ev).P.Q());
});
$p.k = (function() {
  return this.ev.a.length;
});
$p.s = (function(index) {
  return this.ev.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.ev, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofRef) ? $m_s_Array$().mO(this.ev, that.ev) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.ev);
});
$p.d4 = (function() {
  return this.ev;
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofRef(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cm)));
}
var $d_scm_ArraySeq$ofRef = new $TypeData().i($c_scm_ArraySeq$ofRef, "scala.collection.mutable.ArraySeq$ofRef", ({
  cm: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofShort(array) {
  this.fb = null;
  this.fb = array;
}
$p = $c_scm_ArraySeq$ofShort.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofShort;
/** @constructor */
function $h_scm_ArraySeq$ofShort() {
}
$h_scm_ArraySeq$ofShort.prototype = $p;
$p.k = (function() {
  return this.fb.a.length;
});
$p.i6 = (function(index) {
  return this.fb.a[index];
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.fb, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofShort) ? $m_ju_Arrays$().mM(this.fb, that.fb) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.fb);
});
$p.d4 = (function() {
  return this.fb;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$ShortManifest$();
});
$p.s = (function(i) {
  return this.i6(i);
});
$p.l = (function(v1) {
  return this.i6((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofShort(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cn)));
}
var $d_scm_ArraySeq$ofShort = new $TypeData().i($c_scm_ArraySeq$ofShort, "scala.collection.mutable.ArraySeq$ofShort", ({
  cn: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofUnit(array) {
  this.fZ = null;
  this.fZ = array;
}
$p = $c_scm_ArraySeq$ofUnit.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofUnit;
/** @constructor */
function $h_scm_ArraySeq$ofUnit() {
}
$h_scm_ArraySeq$ofUnit.prototype = $p;
$p.k = (function() {
  return this.fZ.a.length;
});
$p.i7 = (function(index) {
});
$p.p = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.by(this.fZ, this$1.b5);
});
$p.m = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofUnit) ? (this.fZ.a.length === that.fZ.a.length) : $c_scm_ArraySeq.prototype.m.call(this, that));
});
$p.d = (function() {
  return new $c_sc_ArrayOps$ArrayIterator(this.fZ);
});
$p.d4 = (function() {
  return this.fZ;
});
$p.bc = (function() {
  return $m_s_reflect_ManifestFactory$UnitManifest$();
});
$p.s = (function(i) {
  this.i7(i);
});
$p.l = (function(v1) {
  this.i7((v1 | 0));
});
function $isArrayOf_scm_ArraySeq$ofUnit(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.co)));
}
var $d_scm_ArraySeq$ofUnit = new $TypeData().i($c_scm_ArraySeq$ofUnit, "scala.collection.mutable.ArraySeq$ofUnit", ({
  co: 1,
  a4: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  l: 1,
  p: 1,
  a: 1
}));
function $ct_scm_HashMap__I__D__($thiz, initialCapacity, loadFactor) {
  $thiz.k9 = loadFactor;
  $thiz.aK = new ($d_scm_HashMap$Node.r().C)($p_scm_HashMap__tableSizeFor__I__I($thiz, initialCapacity));
  $thiz.iL = $p_scm_HashMap__newThreshold__I__I($thiz, $thiz.aK.a.length);
  $thiz.dN = 0;
  return $thiz;
}
function $ct_scm_HashMap__($thiz) {
  $ct_scm_HashMap__I__D__($thiz, 16, 0.75);
  return $thiz;
}
function $p_scm_HashMap__put0__O__O__I__Z__s_Some($thiz, key, value, hash, getOld) {
  if ((((1 + $thiz.dN) | 0) >= $thiz.iL)) {
    $p_scm_HashMap__growTable__I__V($thiz, ($thiz.aK.a.length << 1));
  }
  return $p_scm_HashMap__put0__O__O__Z__I__I__s_Some($thiz, key, value, getOld, hash, (hash & (($thiz.aK.a.length - 1) | 0)));
}
function $p_scm_HashMap__put0__O__O__Z__s_Some($thiz, key, value, getOld) {
  if ((((1 + $thiz.dN) | 0) >= $thiz.iL)) {
    $p_scm_HashMap__growTable__I__V($thiz, ($thiz.aK.a.length << 1));
  }
  var originalHash = $m_sr_Statics$().u(key);
  var hash = (originalHash ^ ((originalHash >>> 16) | 0));
  return $p_scm_HashMap__put0__O__O__Z__I__I__s_Some($thiz, key, value, getOld, hash, (hash & (($thiz.aK.a.length - 1) | 0)));
}
function $p_scm_HashMap__put0__O__O__Z__I__I__s_Some($thiz, key, value, getOld, hash, idx) {
  matchResult7: {
    var x30 = $thiz.aK.a[idx];
    if ((x30 === null)) {
      $thiz.aK.a[idx] = new $c_scm_HashMap$Node(key, hash, value, null);
      break matchResult7;
    }
    var prev = null;
    var n = x30;
    while (((n !== null) && (n.e6 <= hash))) {
      if (((n.e6 === hash) && $m_sr_BoxesRunTime$().o(key, n.fd))) {
        var old$2 = n.dp;
        var this$2 = n;
        this$2.dp = value;
        return (getOld ? new $c_s_Some(old$2) : null);
      }
      prev = n;
      n = n.bn;
    }
    if ((prev === null)) {
      $thiz.aK.a[idx] = new $c_scm_HashMap$Node(key, hash, value, x30);
    } else {
      var this$6 = prev;
      var n$1 = new $c_scm_HashMap$Node(key, hash, value, prev.bn);
      this$6.bn = n$1;
    }
  }
  $thiz.dN = ((1 + $thiz.dN) | 0);
  return null;
}
function $p_scm_HashMap__growTable__I__V($thiz, newlen) {
  if ((newlen < 0)) {
    throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), (("new HashMap table size " + newlen) + " exceeds maximum"));
  }
  var oldlen = $thiz.aK.a.length;
  $thiz.iL = $p_scm_HashMap__newThreshold__I__I($thiz, newlen);
  if (($thiz.dN === 0)) {
    $thiz.aK = new ($d_scm_HashMap$Node.r().C)(newlen);
  } else {
    $thiz.aK = $m_ju_Arrays$().ab($thiz.aK, newlen);
    var preLow = new $c_scm_HashMap$Node(null, 0, null, null);
    var preHigh = new $c_scm_HashMap$Node(null, 0, null, null);
    while ((oldlen < newlen)) {
      var i = 0;
      while ((i < oldlen)) {
        var old = $thiz.aK.a[i];
        if ((old !== null)) {
          preLow.bn = null;
          preHigh.bn = null;
          var lastLow = preLow;
          var lastHigh = preHigh;
          var n = old;
          while ((n !== null)) {
            var next = n.bn;
            if (((n.e6 & oldlen) === 0)) {
              var this$2 = lastLow;
              var n$1 = n;
              this$2.bn = n$1;
              lastLow = n;
            } else {
              var this$3 = lastHigh;
              var n$2 = n;
              this$3.bn = n$2;
              lastHigh = n;
            }
            n = next;
          }
          var this$4 = lastLow;
          this$4.bn = null;
          if ((old !== preLow.bn)) {
            $thiz.aK.a[i] = preLow.bn;
          }
          if ((preHigh.bn !== null)) {
            $thiz.aK.a[((i + oldlen) | 0)] = preHigh.bn;
            var this$5 = lastHigh;
            this$5.bn = null;
          }
        }
        i = ((1 + i) | 0);
      }
      oldlen = (oldlen << 1);
    }
  }
}
function $p_scm_HashMap__tableSizeFor__I__I($thiz, capacity) {
  var x = ((capacity - 1) | 0);
  var i = ((x > 4) ? x : 4);
  var x$1 = ((((-2147483648) >> Math.clz32(i)) & i) << 1);
  return ((x$1 < 1073741824) ? x$1 : 1073741824);
}
function $p_scm_HashMap__newThreshold__I__I($thiz, size) {
  return $doubleToInt((size * $thiz.k9));
}
/** @constructor */
function $c_scm_HashMap() {
  this.k9 = 0.0;
  this.aK = null;
  this.iL = 0;
  this.dN = 0;
}
$p = $c_scm_HashMap.prototype = new $h_scm_AbstractMap();
$p.constructor = $c_scm_HashMap;
/** @constructor */
function $h_scm_HashMap() {
}
$h_scm_HashMap.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.an = (function() {
  return this.dN;
});
$p.bj = (function(size) {
  var target = $p_scm_HashMap__tableSizeFor__I__I(this, $doubleToInt((((1 + size) | 0) / this.k9)));
  if ((target > this.aK.a.length)) {
    $p_scm_HashMap__growTable__I__V(this, target);
  }
});
$p.mj = (function(xs) {
  $f_scm_Builder__sizeHint__sc_IterableOnce__I__V(this, xs, 0);
  if ((xs instanceof $c_sci_HashMap)) {
    var f = new $c_sr_AbstractFunction3_$$Lambda$d1e06cbab540de4f9f09e7182f18ea80659b9825(((v1$2, v2$2, v3$2) => {
      var h = (v3$2 | 0);
      $p_scm_HashMap__put0__O__O__I__Z__s_Some(this, v1$2, v2$2, (h ^ ((h >>> 16) | 0)), false);
    }));
    xs.b8.kw(f);
    return this;
  } else if ((xs instanceof $c_scm_HashMap)) {
    var iter = xs.n3();
    while (iter.n()) {
      var next = iter.f();
      $p_scm_HashMap__put0__O__O__I__Z__s_Some(this, next.fd, next.dp, next.e6, false);
    }
    return this;
  } else if (false) {
    var iter$2 = xs.p1();
    while (iter$2.n()) {
      var entry = iter$2.f();
      $p_scm_HashMap__put0__O__O__I__Z__s_Some(this, entry.pA(), entry.qD(), entry.pr(), false);
    }
    return this;
  } else {
    return ($is_scm_Map(xs) ? (xs.dz(new $c_sr_AbstractFunction2_$$Lambda$b4228bd32034ae3b2f0c5fc896319aa4b79b55f8(((key$2, value$2) => {
      var originalHash = $m_sr_Statics$().u(key$2);
      return $p_scm_HashMap__put0__O__O__I__Z__s_Some(this, key$2, value$2, (originalHash ^ ((originalHash >>> 16) | 0)), false);
    }))), this) : $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, xs));
  }
});
$p.d = (function() {
  return ((this.dN === 0) ? $m_sc_Iterator$().C : new $c_scm_HashMap$$anon$1(this));
});
$p.n3 = (function() {
  return ((this.dN === 0) ? $m_sc_Iterator$().C : new $c_scm_HashMap$$anon$4(this));
});
$p.cl = (function(key) {
  var originalHash = $m_sr_Statics$().u(key);
  var hash = (originalHash ^ ((originalHash >>> 16) | 0));
  matchResult1: {
    var x34;
    var x1 = this.aK.a[(hash & ((this.aK.a.length - 1) | 0))];
    if ((x1 === null)) {
      var x34 = null;
      break matchResult1;
    }
    var x34 = x1.kv(key, hash);
  }
  if ((x34 === null)) {
    return $m_s_None$();
  }
  return new $c_s_Some(x34.dp);
});
$p.l = (function(key) {
  var originalHash = $m_sr_Statics$().u(key);
  var hash = (originalHash ^ ((originalHash >>> 16) | 0));
  matchResult1: {
    var x35;
    var x1 = this.aK.a[(hash & ((this.aK.a.length - 1) | 0))];
    if ((x1 === null)) {
      var x35 = null;
      break matchResult1;
    }
    var x35 = x1.kv(key, hash);
  }
  if ((x35 === null)) {
    return $f_sc_MapOps__default__O__O(this, key);
  }
  return x35.dp;
});
$p.fu = (function(key, default$1) {
  if ((!($objectGetClass(this) === $d_scm_HashMap.l()))) {
    return $f_sc_MapOps__getOrElse__O__F0__O(this, key, default$1);
  } else {
    var originalHash = $m_sr_Statics$().u(key);
    var hash = (originalHash ^ ((originalHash >>> 16) | 0));
    matchResult1: {
      var nd;
      var x1 = this.aK.a[(hash & ((this.aK.a.length - 1) | 0))];
      if ((x1 === null)) {
        var nd = null;
        break matchResult1;
      }
      var nd = x1.kv(key, hash);
    }
    return ((nd === null) ? default$1.b6() : nd.dp);
  }
});
$p.os = (function(elem) {
  $p_scm_HashMap__put0__O__O__Z__s_Some(this, elem.J(), elem.D(), false);
  return this;
});
$p.q = (function() {
  return this.dN;
});
$p.g = (function() {
  return (this.dN === 0);
});
$p.dz = (function(f) {
  var len = this.aK.a.length;
  var i = 0;
  while ((i < len)) {
    var n = this.aK.a[i];
    if ((n !== null)) {
      n.dz(f);
    }
    i = ((1 + i) | 0);
  }
});
$p.gp = (function() {
  return $m_scm_HashMap$();
});
$p.bd = (function() {
  return "HashMap";
});
$p.p = (function() {
  if (this.g()) {
    return $m_s_util_hashing_MurmurHash3$().iT;
  } else {
    var tupleHashIterator = new $c_scm_HashMap$$anon$5(this);
    return $m_s_util_hashing_MurmurHash3$().l0(tupleHashIterator, $m_s_util_hashing_MurmurHash3$().eB);
  }
});
$p.bq = (function(elems) {
  return this.mj(elems);
});
$p.aa = (function(elem) {
  return this.os(elem);
});
function $isArrayOf_scm_HashMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cp)));
}
var $d_scm_HashMap = new $TypeData().i($c_scm_HashMap, "scala.collection.mutable.HashMap", ({
  cp: 1,
  cc: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  F: 1,
  x: 1,
  E: 1,
  C: 1,
  D: 1,
  K: 1,
  ak: 1,
  cr: 1,
  aL: 1,
  l: 1,
  aV: 1,
  a: 1
}));
function $ct_sci_BigVector__AO__AO__I__($thiz, _prefix1, suffix1, length0) {
  $thiz.h = suffix1;
  $thiz.j = length0;
  $ct_sci_Vector__AO__($thiz, _prefix1);
  return $thiz;
}
/** @constructor */
function $c_sci_BigVector() {
  this.c = null;
  this.h = null;
  this.j = 0;
}
$p = $c_sci_BigVector.prototype = new $h_sci_VectorImpl();
$p.constructor = $c_sci_BigVector;
/** @constructor */
function $h_sci_BigVector() {
}
$h_sci_BigVector.prototype = $p;
$p.mR = (function(f) {
  var c = this.dE();
  var i = 1;
  while ((i < c)) {
    var $x_1 = $m_sci_VectorStatics$();
    var idx = i;
    var c$1 = (((c + ((c >>> 31) | 0)) | 0) >> 1);
    var a = ((idx - c$1) | 0);
    var sign = (a >> 31);
    $x_1.jb(((((((1 + c$1) | 0) - (((a ^ sign) - sign) | 0)) | 0) - 1) | 0), this.dT(i), f);
    i = ((1 + i) | 0);
  }
});
function $isArrayOf_sci_BigVector(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ao)));
}
/** @constructor */
function $c_sci_Queue$EmptyQueue$() {
  this.bv = null;
  this.d2 = null;
  $ct_sci_Queue__sci_List__sci_List__(this, $m_sci_Nil$(), $m_sci_Nil$());
}
$p = $c_sci_Queue$EmptyQueue$.prototype = new $h_sci_Queue();
$p.constructor = $c_sci_Queue$EmptyQueue$;
/** @constructor */
function $h_sci_Queue$EmptyQueue$() {
}
$h_sci_Queue$EmptyQueue$.prototype = $p;
var $d_sci_Queue$EmptyQueue$ = new $TypeData().i($c_sci_Queue$EmptyQueue$, "scala.collection.immutable.Queue$EmptyQueue$", ({
  fh: 1,
  aZ: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  ax: 1,
  am: 1,
  aA: 1,
  az: 1,
  l: 1,
  p: 1,
  aJ: 1,
  z: 1,
  a: 1,
  I: 1
}));
var $n_sci_Queue$EmptyQueue$;
function $m_sci_Queue$EmptyQueue$() {
  if ((!$n_sci_Queue$EmptyQueue$)) {
    $n_sci_Queue$EmptyQueue$ = new $c_sci_Queue$EmptyQueue$();
  }
  return $n_sci_Queue$EmptyQueue$;
}
/** @constructor */
function $c_sci_Vector1(_data1) {
  this.c = null;
  $ct_sci_Vector__AO__(this, _data1);
}
$p = $c_sci_Vector1.prototype = new $h_sci_VectorImpl();
$p.constructor = $c_sci_Vector1;
/** @constructor */
function $h_sci_Vector1() {
}
$h_sci_Vector1.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.c.a.length))) {
    return this.c.a[index];
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.c.a.length))) {
    var a1 = this.c;
    var a1c = a1.i();
    a1c.a[index] = elem;
    return new $c_sci_Vector1(a1c);
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.c.a.length < 32)) {
    return new $c_sci_Vector1($m_sci_VectorStatics$().gY(this.c, elem));
  } else {
    var $x_2 = this.c;
    var $x_1 = $m_sci_VectorStatics$().ar;
    var a = new $ac_O(1);
    a.a[0] = elem;
    return new $c_sci_Vector2($x_2, 32, $x_1, a, 33);
  }
});
$p.gr = (function(elem) {
  var len1 = this.c.a.length;
  if ((len1 < 32)) {
    return new $c_sci_Vector1($m_sci_VectorStatics$().gZ(elem, this.c));
  } else {
    var a = new $ac_O(1);
    a.a[0] = elem;
    return new $c_sci_Vector2(a, 1, $m_sci_VectorStatics$().ar, this.c, ((1 + len1) | 0));
  }
});
$p.aO = (function(f) {
  return new $c_sci_Vector1($m_sci_VectorStatics$().dB(this.c, f));
});
$p.dE = (function() {
  return 1;
});
$p.dT = (function(idx) {
  return this.c;
});
$p.cP = (function(suffix, k) {
  var data1b = $m_sci_VectorStatics$().gX(this.c, suffix);
  return ((data1b !== null) ? new $c_sci_Vector1(data1b) : $c_sci_Vector.prototype.cP.call(this, suffix, k));
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.c.a.length))) {
    return this.c.a[index];
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector1(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c6)));
}
var $d_sci_Vector1 = new $TypeData().i($c_sci_Vector1, "scala.collection.immutable.Vector1", ({
  c6: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_$colon$colon(head, next) {
  this.jM = null;
  this.el = null;
  this.jM = head;
  this.el = next;
}
$p = $c_sci_$colon$colon.prototype = new $h_sci_List();
$p.constructor = $c_sci_$colon$colon;
/** @constructor */
function $h_sci_$colon$colon() {
}
$h_sci_$colon$colon.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.M = (function() {
  return 2;
});
$p.O = (function() {
  return "::";
});
$p.N = (function(n) {
  if ((n === 0)) {
    return this.jM;
  }
  if ((n === 1)) {
    return this.el;
  }
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.w = (function() {
  return this.jM;
});
$p.aG = (function() {
  return this.el;
});
var $d_sci_$colon$colon = new $TypeData().i($c_sci_$colon$colon, "scala.collection.immutable.$colon$colon", ({
  eE: 1,
  aX: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  ax: 1,
  am: 1,
  aA: 1,
  az: 1,
  l: 1,
  p: 1,
  aJ: 1,
  z: 1,
  a: 1,
  I: 1,
  q: 1
}));
/** @constructor */
function $c_sci_Nil$() {
  $n_sci_Nil$ = this;
  var _1 = $m_sci_Nil$();
  $m_sci_Nil$();
}
$p = $c_sci_Nil$.prototype = new $h_sci_List();
$p.constructor = $c_sci_Nil$;
/** @constructor */
function $h_sci_Nil$() {
}
$h_sci_Nil$.prototype = $p;
$p.at = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.M = (function() {
  return 0;
});
$p.O = (function() {
  return "Nil";
});
$p.N = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__I__(new $c_jl_IndexOutOfBoundsException(), n);
});
$p.kD = (function() {
  throw new $c_ju_NoSuchElementException("head of empty list");
});
$p.qx = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.pB = (function() {
  throw new $c_ju_NoSuchElementException("last of empty list");
});
$p.q = (function() {
  return 0;
});
$p.d = (function() {
  return $m_sc_Iterator$().C;
});
$p.w = (function() {
  this.kD();
});
$p.aG = (function() {
  this.qx();
});
$p.go = (function() {
  this.pB();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  fb: 1,
  aX: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  ax: 1,
  am: 1,
  aA: 1,
  az: 1,
  l: 1,
  p: 1,
  aJ: 1,
  z: 1,
  a: 1,
  I: 1,
  q: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
/** @constructor */
function $c_sci_Vector0$() {
  this.c = null;
  this.h = null;
  this.j = 0;
  $ct_sci_BigVector__AO__AO__I__(this, $m_sci_VectorStatics$().k1, $m_sci_VectorStatics$().k1, 0);
}
$p = $c_sci_Vector0$.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector0$;
/** @constructor */
function $h_sci_Vector0$() {
}
$h_sci_Vector0$.prototype = $p;
$p.mp = (function(index) {
  throw this.br(index);
});
$p.fy = (function(index, elem) {
  throw this.br(index);
});
$p.ca = (function(elem) {
  var a = new $ac_O(1);
  a.a[0] = elem;
  return new $c_sci_Vector1(a);
});
$p.gr = (function(elem) {
  var a = new $ac_O(1);
  a.a[0] = elem;
  return new $c_sci_Vector1(a);
});
$p.aO = (function(f) {
  return this;
});
$p.dE = (function() {
  return 0;
});
$p.dT = (function(idx) {
  return null;
});
$p.m = (function(o) {
  return ((this === o) || ((o instanceof $c_sci_Vector) ? false : $f_sc_Seq__equals__O__Z(this, o)));
});
$p.cP = (function(suffix, k) {
  return $m_sci_Vector$().dA(suffix);
});
$p.br = (function(index) {
  return $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (index + " is out of bounds (empty vector)"));
});
$p.s = (function(i) {
  this.mp(i);
});
$p.l = (function(v1) {
  this.mp((v1 | 0));
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this;
});
var $d_sci_Vector0$ = new $TypeData().i($c_sci_Vector0$, "scala.collection.immutable.Vector0$", ({
  fq: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
var $n_sci_Vector0$;
function $m_sci_Vector0$() {
  if ((!$n_sci_Vector0$)) {
    $n_sci_Vector0$ = new $c_sci_Vector0$();
  }
  return $n_sci_Vector0$;
}
/** @constructor */
function $c_sci_Vector2(_prefix1, len1, data2, _suffix1, _length0) {
  this.c = null;
  this.h = null;
  this.j = 0;
  this.bM = 0;
  this.bl = null;
  this.bM = len1;
  this.bl = data2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector2.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector2;
/** @constructor */
function $h_sci_Vector2() {
}
$h_sci_Vector2.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.bM) | 0);
    if ((io >= 0)) {
      var i2 = ((io >>> 5) | 0);
      var i1 = (31 & io);
      return ((i2 < this.bl.a.length) ? this.bl.a[i2].a[i1] : this.h.a[(31 & io)]);
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.j))) {
    if ((index >= this.bM)) {
      var io = ((index - this.bM) | 0);
      var i2 = ((io >>> 5) | 0);
      var i1 = (31 & io);
      if ((i2 < this.bl.a.length)) {
        var a2 = this.bl;
        var a2c = a2.i();
        var a1 = a2c.a[i2];
        var a1c = a1.i();
        a1c.a[i1] = elem;
        a2c.a[i2] = a1c;
        return new $c_sci_Vector2(this.c, this.bM, a2c, this.h, this.j);
      } else {
        var a1$1 = this.h;
        var a1c$1 = a1$1.i();
        a1c$1.a[i1] = elem;
        return new $c_sci_Vector2(this.c, this.bM, this.bl, a1c$1, this.j);
      }
    } else {
      var a1$2 = this.c;
      var a1c$2 = a1$2.i();
      a1c$2.a[index] = elem;
      return new $c_sci_Vector2(a1c$2, this.bM, this.bl, this.h, this.j);
    }
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.h.a.length < 32)) {
    var suffix1$3 = $m_sci_VectorStatics$().gY(this.h, elem);
    var length0$3 = ((1 + this.j) | 0);
    return new $c_sci_Vector2(this.c, this.bM, this.bl, suffix1$3, length0$3);
  } else if ((this.bl.a.length < 30)) {
    var data2$4 = $m_sci_VectorStatics$().F(this.bl, this.h);
    var a = new $ac_O(1);
    a.a[0] = elem;
    var length0$4 = ((1 + this.j) | 0);
    return new $c_sci_Vector2(this.c, this.bM, data2$4, a, length0$4);
  } else {
    var $x_5 = this.c;
    var $x_4 = this.bM;
    var $x_3 = this.bl;
    var $x_2 = this.bM;
    var $x_1 = $m_sci_VectorStatics$().bN;
    var x = this.h;
    var a$1 = new ($d_O.r().r().C)(1);
    a$1.a[0] = x;
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    return new $c_sci_Vector3($x_5, $x_4, $x_3, ((960 + $x_2) | 0), $x_1, a$1, a$2, ((1 + this.j) | 0));
  }
});
$p.gr = (function(elem) {
  if ((this.bM < 32)) {
    var prefix1$5 = $m_sci_VectorStatics$().gZ(elem, this.c);
    var len1$5 = ((1 + this.bM) | 0);
    var length0$5 = ((1 + this.j) | 0);
    return new $c_sci_Vector2(prefix1$5, len1$5, this.bl, this.h, length0$5);
  } else if ((this.bl.a.length < 30)) {
    var a = new $ac_O(1);
    a.a[0] = elem;
    var data2$6 = $m_sci_VectorStatics$().z(this.c, this.bl);
    var length0$6 = ((1 + this.j) | 0);
    return new $c_sci_Vector2(a, 1, data2$6, this.h, length0$6);
  } else {
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var x = this.c;
    var a$2 = new ($d_O.r().r().C)(1);
    a$2.a[0] = x;
    return new $c_sci_Vector3(a$1, 1, a$2, ((1 + this.bM) | 0), $m_sci_VectorStatics$().bN, this.bl, this.h, ((1 + this.j) | 0));
  }
});
$p.aO = (function(f) {
  var prefix1$7 = $m_sci_VectorStatics$().dB(this.c, f);
  var data2$7 = $m_sci_VectorStatics$().aP(2, this.bl, f);
  var suffix1$7 = $m_sci_VectorStatics$().dB(this.h, f);
  return new $c_sci_Vector2(prefix1$7, this.bM, data2$7, suffix1$7, this.j);
});
$p.dE = (function() {
  return 3;
});
$p.dT = (function(idx) {
  switch (idx) {
    case 0: {
      return this.c;
      break;
    }
    case 1: {
      return this.bl;
      break;
    }
    case 2: {
      return this.h;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.cP = (function(suffix, k) {
  var suffix1b = $m_sci_VectorStatics$().gX(this.h, suffix);
  if ((suffix1b !== null)) {
    var length0$11 = ((((this.j - this.h.a.length) | 0) + suffix1b.a.length) | 0);
    return new $c_sci_Vector2(this.c, this.bM, this.bl, suffix1b, length0$11);
  } else {
    return $c_sci_Vector.prototype.cP.call(this, suffix, k);
  }
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.bM) | 0);
    if ((io >= 0)) {
      var i2 = ((io >>> 5) | 0);
      var i1 = (31 & io);
      return ((i2 < this.bl.a.length) ? this.bl.a[i2].a[i1] : this.h.a[(31 & io)]);
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c7)));
}
var $d_sci_Vector2 = new $TypeData().i($c_sci_Vector2, "scala.collection.immutable.Vector2", ({
  c7: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_Vector3(_prefix1, len1, prefix2, len12, data3, suffix2, _suffix1, _length0) {
  this.c = null;
  this.h = null;
  this.j = 0;
  this.bw = 0;
  this.bx = null;
  this.b9 = 0;
  this.aT = null;
  this.b1 = null;
  this.bw = len1;
  this.bx = prefix2;
  this.b9 = len12;
  this.aT = data3;
  this.b1 = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector3.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector3;
/** @constructor */
function $h_sci_Vector3() {
}
$h_sci_Vector3.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.b9) | 0);
    if ((io >= 0)) {
      var i3 = ((io >>> 10) | 0);
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i3 < this.aT.a.length) ? this.aT.a[i3].a[i2].a[i1] : ((i2 < this.b1.a.length) ? this.b1.a[i2].a[i1] : this.h.a[i1]));
    } else if ((index >= this.bw)) {
      var io$2 = ((index - this.bw) | 0);
      return this.bx.a[((io$2 >>> 5) | 0)].a[(31 & io$2)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.j))) {
    if ((index >= this.b9)) {
      var io = ((index - this.b9) | 0);
      var i3 = ((io >>> 10) | 0);
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      if ((i3 < this.aT.a.length)) {
        var a3 = this.aT;
        var a3c = a3.i();
        var a2 = a3c.a[i3];
        var a2c = a2.i();
        var a1 = a2c.a[i2];
        var a1c = a1.i();
        a1c.a[i1] = elem;
        a2c.a[i2] = a1c;
        a3c.a[i3] = a2c;
        return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, a3c, this.b1, this.h, this.j);
      } else if ((i2 < this.b1.a.length)) {
        var a2$1 = this.b1;
        var a2c$1 = a2$1.i();
        var a1$1 = a2c$1.a[i2];
        var a1c$1 = a1$1.i();
        a1c$1.a[i1] = elem;
        a2c$1.a[i2] = a1c$1;
        return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, this.aT, a2c$1, this.h, this.j);
      } else {
        var a1$2 = this.h;
        var a1c$2 = a1$2.i();
        a1c$2.a[i1] = elem;
        return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, this.aT, this.b1, a1c$2, this.j);
      }
    } else if ((index >= this.bw)) {
      var io$2 = ((index - this.bw) | 0);
      var a2$2 = this.bx;
      var idx2 = ((io$2 >>> 5) | 0);
      var idx1 = (31 & io$2);
      var a2c$2 = a2$2.i();
      var a1$3 = a2c$2.a[idx2];
      var a1c$3 = a1$3.i();
      a1c$3.a[idx1] = elem;
      a2c$2.a[idx2] = a1c$3;
      return new $c_sci_Vector3(this.c, this.bw, a2c$2, this.b9, this.aT, this.b1, this.h, this.j);
    } else {
      var a1$4 = this.c;
      var a1c$4 = a1$4.i();
      a1c$4.a[index] = elem;
      return new $c_sci_Vector3(a1c$4, this.bw, this.bx, this.b9, this.aT, this.b1, this.h, this.j);
    }
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.h.a.length < 32)) {
    var suffix1$16 = $m_sci_VectorStatics$().gY(this.h, elem);
    var length0$16 = ((1 + this.j) | 0);
    return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, this.aT, this.b1, suffix1$16, length0$16);
  } else if ((this.b1.a.length < 31)) {
    var suffix2$6 = $m_sci_VectorStatics$().F(this.b1, this.h);
    var a = new $ac_O(1);
    a.a[0] = elem;
    var length0$17 = ((1 + this.j) | 0);
    return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, this.aT, suffix2$6, a, length0$17);
  } else if ((this.aT.a.length < 30)) {
    var data3$7 = $m_sci_VectorStatics$().F(this.aT, $m_sci_VectorStatics$().F(this.b1, this.h));
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var length0$18 = ((1 + this.j) | 0);
    return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, data3$7, $m_sci_VectorStatics$().ar, a$1, length0$18);
  } else {
    var $x_8 = this.c;
    var $x_7 = this.bw;
    var $x_6 = this.bx;
    var $x_5 = this.b9;
    var $x_4 = this.aT;
    var $x_3 = this.b9;
    var $x_2 = $m_sci_VectorStatics$().dM;
    var x = $m_sci_VectorStatics$().F(this.b1, this.h);
    var a$2 = new ($d_O.r().r().r().C)(1);
    a$2.a[0] = x;
    var $x_1 = $m_sci_VectorStatics$().ar;
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    return new $c_sci_Vector4($x_8, $x_7, $x_6, $x_5, $x_4, ((30720 + $x_3) | 0), $x_2, a$2, $x_1, a$3, ((1 + this.j) | 0));
  }
});
$p.gr = (function(elem) {
  if ((this.bw < 32)) {
    var prefix1$18 = $m_sci_VectorStatics$().gZ(elem, this.c);
    var len1$18 = ((1 + this.bw) | 0);
    var len12$8 = ((1 + this.b9) | 0);
    var length0$19 = ((1 + this.j) | 0);
    return new $c_sci_Vector3(prefix1$18, len1$18, this.bx, len12$8, this.aT, this.b1, this.h, length0$19);
  } else if ((this.b9 < 1024)) {
    var a = new $ac_O(1);
    a.a[0] = elem;
    var prefix2$9 = $m_sci_VectorStatics$().z(this.c, this.bx);
    var len12$9 = ((1 + this.b9) | 0);
    var length0$20 = ((1 + this.j) | 0);
    return new $c_sci_Vector3(a, 1, prefix2$9, len12$9, this.aT, this.b1, this.h, length0$20);
  } else if ((this.aT.a.length < 30)) {
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var data3$10 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.bx), this.aT);
    var length0$21 = ((1 + this.j) | 0);
    var suffix2$9 = this.b1;
    var suffix1$21 = this.h;
    return new $c_sci_Vector3(a$1, 1, $m_sci_VectorStatics$().ar, 1, data3$10, suffix2$9, suffix1$21, length0$21);
  } else {
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var $x_1 = $m_sci_VectorStatics$().ar;
    var x = $m_sci_VectorStatics$().z(this.c, this.bx);
    var a$3 = new ($d_O.r().r().r().C)(1);
    a$3.a[0] = x;
    return new $c_sci_Vector4(a$2, 1, $x_1, 1, a$3, ((1 + this.b9) | 0), $m_sci_VectorStatics$().dM, this.aT, this.b1, this.h, ((1 + this.j) | 0));
  }
});
$p.aO = (function(f) {
  var prefix1$21 = $m_sci_VectorStatics$().dB(this.c, f);
  var prefix2$10 = $m_sci_VectorStatics$().aP(2, this.bx, f);
  var data3$11 = $m_sci_VectorStatics$().aP(3, this.aT, f);
  var suffix2$10 = $m_sci_VectorStatics$().aP(2, this.b1, f);
  var suffix1$22 = $m_sci_VectorStatics$().dB(this.h, f);
  return new $c_sci_Vector3(prefix1$21, this.bw, prefix2$10, this.b9, data3$11, suffix2$10, suffix1$22, this.j);
});
$p.dE = (function() {
  return 5;
});
$p.dT = (function(idx) {
  switch (idx) {
    case 0: {
      return this.c;
      break;
    }
    case 1: {
      return this.bx;
      break;
    }
    case 2: {
      return this.aT;
      break;
    }
    case 3: {
      return this.b1;
      break;
    }
    case 4: {
      return this.h;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.cP = (function(suffix, k) {
  var suffix1b = $m_sci_VectorStatics$().gX(this.h, suffix);
  if ((suffix1b !== null)) {
    var length0$26 = ((((this.j - this.h.a.length) | 0) + suffix1b.a.length) | 0);
    return new $c_sci_Vector3(this.c, this.bw, this.bx, this.b9, this.aT, this.b1, suffix1b, length0$26);
  } else {
    return $c_sci_Vector.prototype.cP.call(this, suffix, k);
  }
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.b9) | 0);
    if ((io >= 0)) {
      var i3 = ((io >>> 10) | 0);
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i3 < this.aT.a.length) ? this.aT.a[i3].a[i2].a[i1] : ((i2 < this.b1.a.length) ? this.b1.a[i2].a[i1] : this.h.a[i1]));
    } else if ((index >= this.bw)) {
      var io$2 = ((index - this.bw) | 0);
      return this.bx.a[((io$2 >>> 5) | 0)].a[(31 & io$2)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c8)));
}
var $d_sci_Vector3 = new $TypeData().i($c_sci_Vector3, "scala.collection.immutable.Vector3", ({
  c8: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_Vector4(_prefix1, len1, prefix2, len12, prefix3, len123, data4, suffix3, suffix2, _suffix1, _length0) {
  this.c = null;
  this.h = null;
  this.j = 0;
  this.ba = 0;
  this.b3 = null;
  this.b2 = 0;
  this.b4 = null;
  this.aI = 0;
  this.ap = null;
  this.ax = null;
  this.aw = null;
  this.ba = len1;
  this.b3 = prefix2;
  this.b2 = len12;
  this.b4 = prefix3;
  this.aI = len123;
  this.ap = data4;
  this.ax = suffix3;
  this.aw = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector4.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector4;
/** @constructor */
function $h_sci_Vector4() {
}
$h_sci_Vector4.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.aI) | 0);
    if ((io >= 0)) {
      var i4 = ((io >>> 15) | 0);
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i4 < this.ap.a.length) ? this.ap.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.ax.a.length) ? this.ax.a[i3].a[i2].a[i1] : ((i2 < this.aw.a.length) ? this.aw.a[i2].a[i1] : this.h.a[i1])));
    } else if ((index >= this.b2)) {
      var io$2 = ((index - this.b2) | 0);
      return this.b4.a[((io$2 >>> 10) | 0)].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.ba)) {
      var io$3 = ((index - this.ba) | 0);
      return this.b3.a[((io$3 >>> 5) | 0)].a[(31 & io$3)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.j))) {
    if ((index >= this.aI)) {
      var io = ((index - this.aI) | 0);
      var i4 = ((io >>> 15) | 0);
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      if ((i4 < this.ap.a.length)) {
        var a4 = this.ap;
        var a4c = a4.i();
        var a3 = a4c.a[i4];
        var a3c = a3.i();
        var a2 = a3c.a[i3];
        var a2c = a2.i();
        var a1 = a2c.a[i2];
        var a1c = a1.i();
        a1c.a[i1] = elem;
        a2c.a[i2] = a1c;
        a3c.a[i3] = a2c;
        a4c.a[i4] = a3c;
        return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, a4c, this.ax, this.aw, this.h, this.j);
      } else if ((i3 < this.ax.a.length)) {
        var a3$1 = this.ax;
        var a3c$1 = a3$1.i();
        var a2$1 = a3c$1.a[i3];
        var a2c$1 = a2$1.i();
        var a1$1 = a2c$1.a[i2];
        var a1c$1 = a1$1.i();
        a1c$1.a[i1] = elem;
        a2c$1.a[i2] = a1c$1;
        a3c$1.a[i3] = a2c$1;
        return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, a3c$1, this.aw, this.h, this.j);
      } else if ((i2 < this.aw.a.length)) {
        var a2$2 = this.aw;
        var a2c$2 = a2$2.i();
        var a1$2 = a2c$2.a[i2];
        var a1c$2 = a1$2.i();
        a1c$2.a[i1] = elem;
        a2c$2.a[i2] = a1c$2;
        return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, a2c$2, this.h, this.j);
      } else {
        var a1$3 = this.h;
        var a1c$3 = a1$3.i();
        a1c$3.a[i1] = elem;
        return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, this.aw, a1c$3, this.j);
      }
    } else if ((index >= this.b2)) {
      var io$2 = ((index - this.b2) | 0);
      var a3$2 = this.b4;
      var idx3 = ((io$2 >>> 10) | 0);
      var idx2 = (31 & ((io$2 >>> 5) | 0));
      var idx1 = (31 & io$2);
      var a3c$2 = a3$2.i();
      var a2$3 = a3c$2.a[idx3];
      var a2c$3 = a2$3.i();
      var a1$4 = a2c$3.a[idx2];
      var a1c$4 = a1$4.i();
      a1c$4.a[idx1] = elem;
      a2c$3.a[idx2] = a1c$4;
      a3c$2.a[idx3] = a2c$3;
      return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, a3c$2, this.aI, this.ap, this.ax, this.aw, this.h, this.j);
    } else if ((index >= this.ba)) {
      var io$3 = ((index - this.ba) | 0);
      var a2$4 = this.b3;
      var idx2$1 = ((io$3 >>> 5) | 0);
      var idx1$1 = (31 & io$3);
      var a2c$4 = a2$4.i();
      var a1$5 = a2c$4.a[idx2$1];
      var a1c$5 = a1$5.i();
      a1c$5.a[idx1$1] = elem;
      a2c$4.a[idx2$1] = a1c$5;
      return new $c_sci_Vector4(this.c, this.ba, a2c$4, this.b2, this.b4, this.aI, this.ap, this.ax, this.aw, this.h, this.j);
    } else {
      var a1$6 = this.c;
      var a1c$6 = a1$6.i();
      a1c$6.a[index] = elem;
      return new $c_sci_Vector4(a1c$6, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, this.aw, this.h, this.j);
    }
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.h.a.length < 32)) {
    var suffix1$33 = $m_sci_VectorStatics$().gY(this.h, elem);
    var length0$33 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, this.aw, suffix1$33, length0$33);
  } else if ((this.aw.a.length < 31)) {
    var suffix2$22 = $m_sci_VectorStatics$().F(this.aw, this.h);
    var a = new $ac_O(1);
    a.a[0] = elem;
    var length0$34 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, suffix2$22, a, length0$34);
  } else if ((this.ax.a.length < 31)) {
    var suffix3$9 = $m_sci_VectorStatics$().F(this.ax, $m_sci_VectorStatics$().F(this.aw, this.h));
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var length0$35 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, suffix3$9, $m_sci_VectorStatics$().ar, a$1, length0$35);
  } else if ((this.ap.a.length < 30)) {
    var data4$10 = $m_sci_VectorStatics$().F(this.ap, $m_sci_VectorStatics$().F(this.ax, $m_sci_VectorStatics$().F(this.aw, this.h)));
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var length0$36 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, data4$10, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$2, length0$36);
  } else {
    var $x_11 = this.c;
    var $x_10 = this.ba;
    var $x_9 = this.b3;
    var $x_8 = this.b2;
    var $x_7 = this.b4;
    var $x_6 = this.aI;
    var $x_5 = this.ap;
    var $x_4 = this.aI;
    var $x_3 = $m_sci_VectorStatics$().hC;
    var x = $m_sci_VectorStatics$().F(this.ax, $m_sci_VectorStatics$().F(this.aw, this.h));
    var a$3 = new ($d_O.r().r().r().r().C)(1);
    a$3.a[0] = x;
    var $x_2 = $m_sci_VectorStatics$().bN;
    var $x_1 = $m_sci_VectorStatics$().ar;
    var a$4 = new $ac_O(1);
    a$4.a[0] = elem;
    return new $c_sci_Vector5($x_11, $x_10, $x_9, $x_8, $x_7, $x_6, $x_5, ((983040 + $x_4) | 0), $x_3, a$3, $x_2, $x_1, a$4, ((1 + this.j) | 0));
  }
});
$p.gr = (function(elem) {
  if ((this.ba < 32)) {
    var prefix1$35 = $m_sci_VectorStatics$().gZ(elem, this.c);
    var len1$34 = ((1 + this.ba) | 0);
    var len12$25 = ((1 + this.b2) | 0);
    var len123$11 = ((1 + this.aI) | 0);
    var length0$37 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(prefix1$35, len1$34, this.b3, len12$25, this.b4, len123$11, this.ap, this.ax, this.aw, this.h, length0$37);
  } else if ((this.b2 < 1024)) {
    var a = new $ac_O(1);
    a.a[0] = elem;
    var prefix2$26 = $m_sci_VectorStatics$().z(this.c, this.b3);
    var len12$26 = ((1 + this.b2) | 0);
    var len123$12 = ((1 + this.aI) | 0);
    var length0$38 = ((1 + this.j) | 0);
    return new $c_sci_Vector4(a, 1, prefix2$26, len12$26, this.b4, len123$12, this.ap, this.ax, this.aw, this.h, length0$38);
  } else if ((this.aI < 32768)) {
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var prefix3$13 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.b3), this.b4);
    var len123$13 = ((1 + this.aI) | 0);
    var length0$39 = ((1 + this.j) | 0);
    var data4$13 = this.ap;
    var suffix3$12 = this.ax;
    var suffix2$25 = this.aw;
    var suffix1$39 = this.h;
    return new $c_sci_Vector4(a$1, 1, $m_sci_VectorStatics$().ar, 1, prefix3$13, len123$13, data4$13, suffix3$12, suffix2$25, suffix1$39, length0$39);
  } else if ((this.ap.a.length < 30)) {
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var data4$14 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.b3), this.b4), this.ap);
    var length0$40 = ((1 + this.j) | 0);
    var suffix3$13 = this.ax;
    var suffix2$26 = this.aw;
    var suffix1$40 = this.h;
    return new $c_sci_Vector4(a$2, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, data4$14, suffix3$13, suffix2$26, suffix1$40, length0$40);
  } else {
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    var $x_2 = $m_sci_VectorStatics$().ar;
    var $x_1 = $m_sci_VectorStatics$().bN;
    var x = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.b3), this.b4);
    var a$4 = new ($d_O.r().r().r().r().C)(1);
    a$4.a[0] = x;
    return new $c_sci_Vector5(a$3, 1, $x_2, 1, $x_1, 1, a$4, ((1 + this.aI) | 0), $m_sci_VectorStatics$().hC, this.ap, this.ax, this.aw, this.h, ((1 + this.j) | 0));
  }
});
$p.aO = (function(f) {
  var prefix1$39 = $m_sci_VectorStatics$().dB(this.c, f);
  var prefix2$27 = $m_sci_VectorStatics$().aP(2, this.b3, f);
  var prefix3$14 = $m_sci_VectorStatics$().aP(3, this.b4, f);
  var data4$15 = $m_sci_VectorStatics$().aP(4, this.ap, f);
  var suffix3$14 = $m_sci_VectorStatics$().aP(3, this.ax, f);
  var suffix2$27 = $m_sci_VectorStatics$().aP(2, this.aw, f);
  var suffix1$41 = $m_sci_VectorStatics$().dB(this.h, f);
  return new $c_sci_Vector4(prefix1$39, this.ba, prefix2$27, this.b2, prefix3$14, this.aI, data4$15, suffix3$14, suffix2$27, suffix1$41, this.j);
});
$p.dE = (function() {
  return 7;
});
$p.dT = (function(idx) {
  switch (idx) {
    case 0: {
      return this.c;
      break;
    }
    case 1: {
      return this.b3;
      break;
    }
    case 2: {
      return this.b4;
      break;
    }
    case 3: {
      return this.ap;
      break;
    }
    case 4: {
      return this.ax;
      break;
    }
    case 5: {
      return this.aw;
      break;
    }
    case 6: {
      return this.h;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.cP = (function(suffix, k) {
  var suffix1b = $m_sci_VectorStatics$().gX(this.h, suffix);
  if ((suffix1b !== null)) {
    var length0$45 = ((((this.j - this.h.a.length) | 0) + suffix1b.a.length) | 0);
    return new $c_sci_Vector4(this.c, this.ba, this.b3, this.b2, this.b4, this.aI, this.ap, this.ax, this.aw, suffix1b, length0$45);
  } else {
    return $c_sci_Vector.prototype.cP.call(this, suffix, k);
  }
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.aI) | 0);
    if ((io >= 0)) {
      var i4 = ((io >>> 15) | 0);
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i4 < this.ap.a.length) ? this.ap.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.ax.a.length) ? this.ax.a[i3].a[i2].a[i1] : ((i2 < this.aw.a.length) ? this.aw.a[i2].a[i1] : this.h.a[i1])));
    } else if ((index >= this.b2)) {
      var io$2 = ((index - this.b2) | 0);
      return this.b4.a[((io$2 >>> 10) | 0)].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.ba)) {
      var io$3 = ((index - this.ba) | 0);
      return this.b3.a[((io$3 >>> 5) | 0)].a[(31 & io$3)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector4(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.c9)));
}
var $d_sci_Vector4 = new $TypeData().i($c_sci_Vector4, "scala.collection.immutable.Vector4", ({
  c9: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_Vector5(_prefix1, len1, prefix2, len12, prefix3, len123, prefix4, len1234, data5, suffix4, suffix3, suffix2, _suffix1, _length0) {
  this.c = null;
  this.h = null;
  this.j = 0;
  this.aQ = 0;
  this.az = null;
  this.aJ = 0;
  this.aA = null;
  this.ay = 0;
  this.aB = null;
  this.ae = 0;
  this.a3 = null;
  this.a7 = null;
  this.a6 = null;
  this.a5 = null;
  this.aQ = len1;
  this.az = prefix2;
  this.aJ = len12;
  this.aA = prefix3;
  this.ay = len123;
  this.aB = prefix4;
  this.ae = len1234;
  this.a3 = data5;
  this.a7 = suffix4;
  this.a6 = suffix3;
  this.a5 = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector5.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector5;
/** @constructor */
function $h_sci_Vector5() {
}
$h_sci_Vector5.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.ae) | 0);
    if ((io >= 0)) {
      var i5 = ((io >>> 20) | 0);
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i5 < this.a3.a.length) ? this.a3.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.a7.a.length) ? this.a7.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.a6.a.length) ? this.a6.a[i3].a[i2].a[i1] : ((i2 < this.a5.a.length) ? this.a5.a[i2].a[i1] : this.h.a[i1]))));
    } else if ((index >= this.ay)) {
      var io$2 = ((index - this.ay) | 0);
      return this.aB.a[((io$2 >>> 15) | 0)].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.aJ)) {
      var io$3 = ((index - this.aJ) | 0);
      return this.aA.a[((io$3 >>> 10) | 0)].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.aQ)) {
      var io$4 = ((index - this.aQ) | 0);
      return this.az.a[((io$4 >>> 5) | 0)].a[(31 & io$4)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.j))) {
    if ((index >= this.ae)) {
      var io = ((index - this.ae) | 0);
      var i5 = ((io >>> 20) | 0);
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      if ((i5 < this.a3.a.length)) {
        var a5 = this.a3;
        var a5c = a5.i();
        var a4 = a5c.a[i5];
        var a4c = a4.i();
        var a3 = a4c.a[i4];
        var a3c = a3.i();
        var a2 = a3c.a[i3];
        var a2c = a2.i();
        var a1 = a2c.a[i2];
        var a1c = a1.i();
        a1c.a[i1] = elem;
        a2c.a[i2] = a1c;
        a3c.a[i3] = a2c;
        a4c.a[i4] = a3c;
        a5c.a[i5] = a4c;
        return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, a5c, this.a7, this.a6, this.a5, this.h, this.j);
      } else if ((i4 < this.a7.a.length)) {
        var a4$1 = this.a7;
        var a4c$1 = a4$1.i();
        var a3$1 = a4c$1.a[i4];
        var a3c$1 = a3$1.i();
        var a2$1 = a3c$1.a[i3];
        var a2c$1 = a2$1.i();
        var a1$1 = a2c$1.a[i2];
        var a1c$1 = a1$1.i();
        a1c$1.a[i1] = elem;
        a2c$1.a[i2] = a1c$1;
        a3c$1.a[i3] = a2c$1;
        a4c$1.a[i4] = a3c$1;
        return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, a4c$1, this.a6, this.a5, this.h, this.j);
      } else if ((i3 < this.a6.a.length)) {
        var a3$2 = this.a6;
        var a3c$2 = a3$2.i();
        var a2$2 = a3c$2.a[i3];
        var a2c$2 = a2$2.i();
        var a1$2 = a2c$2.a[i2];
        var a1c$2 = a1$2.i();
        a1c$2.a[i1] = elem;
        a2c$2.a[i2] = a1c$2;
        a3c$2.a[i3] = a2c$2;
        return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, a3c$2, this.a5, this.h, this.j);
      } else if ((i2 < this.a5.a.length)) {
        var a2$3 = this.a5;
        var a2c$3 = a2$3.i();
        var a1$3 = a2c$3.a[i2];
        var a1c$3 = a1$3.i();
        a1c$3.a[i1] = elem;
        a2c$3.a[i2] = a1c$3;
        return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, a2c$3, this.h, this.j);
      } else {
        var a1$4 = this.h;
        var a1c$4 = a1$4.i();
        a1c$4.a[i1] = elem;
        return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, a1c$4, this.j);
      }
    } else if ((index >= this.ay)) {
      var io$2 = ((index - this.ay) | 0);
      var a4$2 = this.aB;
      var idx4 = ((io$2 >>> 15) | 0);
      var idx3 = (31 & ((io$2 >>> 10) | 0));
      var idx2 = (31 & ((io$2 >>> 5) | 0));
      var idx1 = (31 & io$2);
      var a4c$2 = a4$2.i();
      var a3$3 = a4c$2.a[idx4];
      var a3c$3 = a3$3.i();
      var a2$4 = a3c$3.a[idx3];
      var a2c$4 = a2$4.i();
      var a1$5 = a2c$4.a[idx2];
      var a1c$5 = a1$5.i();
      a1c$5.a[idx1] = elem;
      a2c$4.a[idx2] = a1c$5;
      a3c$3.a[idx3] = a2c$4;
      a4c$2.a[idx4] = a3c$3;
      return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, a4c$2, this.ae, this.a3, this.a7, this.a6, this.a5, this.h, this.j);
    } else if ((index >= this.aJ)) {
      var io$3 = ((index - this.aJ) | 0);
      var a3$4 = this.aA;
      var idx3$1 = ((io$3 >>> 10) | 0);
      var idx2$1 = (31 & ((io$3 >>> 5) | 0));
      var idx1$1 = (31 & io$3);
      var a3c$4 = a3$4.i();
      var a2$5 = a3c$4.a[idx3$1];
      var a2c$5 = a2$5.i();
      var a1$6 = a2c$5.a[idx2$1];
      var a1c$6 = a1$6.i();
      a1c$6.a[idx1$1] = elem;
      a2c$5.a[idx2$1] = a1c$6;
      a3c$4.a[idx3$1] = a2c$5;
      return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, a3c$4, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, this.h, this.j);
    } else if ((index >= this.aQ)) {
      var io$4 = ((index - this.aQ) | 0);
      var a2$6 = this.az;
      var idx2$2 = ((io$4 >>> 5) | 0);
      var idx1$2 = (31 & io$4);
      var a2c$6 = a2$6.i();
      var a1$7 = a2c$6.a[idx2$2];
      var a1c$7 = a1$7.i();
      a1c$7.a[idx1$2] = elem;
      a2c$6.a[idx2$2] = a1c$7;
      return new $c_sci_Vector5(this.c, this.aQ, a2c$6, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, this.h, this.j);
    } else {
      var a1$8 = this.c;
      var a1c$8 = a1$8.i();
      a1c$8.a[index] = elem;
      return new $c_sci_Vector5(a1c$8, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, this.h, this.j);
    }
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.h.a.length < 32)) {
    var suffix1$54 = $m_sci_VectorStatics$().gY(this.h, elem);
    var length0$54 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, suffix1$54, length0$54);
  } else if ((this.a5.a.length < 31)) {
    var suffix2$41 = $m_sci_VectorStatics$().F(this.a5, this.h);
    var a = new $ac_O(1);
    a.a[0] = elem;
    var length0$55 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, suffix2$41, a, length0$55);
  } else if ((this.a6.a.length < 31)) {
    var suffix3$29 = $m_sci_VectorStatics$().F(this.a6, $m_sci_VectorStatics$().F(this.a5, this.h));
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var length0$56 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, suffix3$29, $m_sci_VectorStatics$().ar, a$1, length0$56);
  } else if ((this.a7.a.length < 31)) {
    var suffix4$12 = $m_sci_VectorStatics$().F(this.a7, $m_sci_VectorStatics$().F(this.a6, $m_sci_VectorStatics$().F(this.a5, this.h)));
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var length0$57 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, suffix4$12, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$2, length0$57);
  } else if ((this.a3.a.length < 30)) {
    var data5$13 = $m_sci_VectorStatics$().F(this.a3, $m_sci_VectorStatics$().F(this.a7, $m_sci_VectorStatics$().F(this.a6, $m_sci_VectorStatics$().F(this.a5, this.h))));
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    var length0$58 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, data5$13, $m_sci_VectorStatics$().dM, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$3, length0$58);
  } else {
    var $x_14 = this.c;
    var $x_13 = this.aQ;
    var $x_12 = this.az;
    var $x_11 = this.aJ;
    var $x_10 = this.aA;
    var $x_9 = this.ay;
    var $x_8 = this.aB;
    var $x_7 = this.ae;
    var $x_6 = this.a3;
    var $x_5 = this.ae;
    var $x_4 = $m_sci_VectorStatics$().k2;
    var x = $m_sci_VectorStatics$().F(this.a7, $m_sci_VectorStatics$().F(this.a6, $m_sci_VectorStatics$().F(this.a5, this.h)));
    var a$4 = new ($d_O.r().r().r().r().r().C)(1);
    a$4.a[0] = x;
    var $x_3 = $m_sci_VectorStatics$().dM;
    var $x_2 = $m_sci_VectorStatics$().bN;
    var $x_1 = $m_sci_VectorStatics$().ar;
    var a$5 = new $ac_O(1);
    a$5.a[0] = elem;
    return new $c_sci_Vector6($x_14, $x_13, $x_12, $x_11, $x_10, $x_9, $x_8, $x_7, $x_6, ((31457280 + $x_5) | 0), $x_4, a$4, $x_3, $x_2, $x_1, a$5, ((1 + this.j) | 0));
  }
});
$p.gr = (function(elem) {
  if ((this.aQ < 32)) {
    var prefix1$56 = $m_sci_VectorStatics$().gZ(elem, this.c);
    var len1$53 = ((1 + this.aQ) | 0);
    var len12$45 = ((1 + this.aJ) | 0);
    var len123$32 = ((1 + this.ay) | 0);
    var len1234$14 = ((1 + this.ae) | 0);
    var length0$59 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(prefix1$56, len1$53, this.az, len12$45, this.aA, len123$32, this.aB, len1234$14, this.a3, this.a7, this.a6, this.a5, this.h, length0$59);
  } else if ((this.aJ < 1024)) {
    var a = new $ac_O(1);
    a.a[0] = elem;
    var prefix2$46 = $m_sci_VectorStatics$().z(this.c, this.az);
    var len12$46 = ((1 + this.aJ) | 0);
    var len123$33 = ((1 + this.ay) | 0);
    var len1234$15 = ((1 + this.ae) | 0);
    var length0$60 = ((1 + this.j) | 0);
    return new $c_sci_Vector5(a, 1, prefix2$46, len12$46, this.aA, len123$33, this.aB, len1234$15, this.a3, this.a7, this.a6, this.a5, this.h, length0$60);
  } else if ((this.ay < 32768)) {
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var prefix3$34 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.az), this.aA);
    var len123$34 = ((1 + this.ay) | 0);
    var len1234$16 = ((1 + this.ae) | 0);
    var length0$61 = ((1 + this.j) | 0);
    var prefix4$16 = this.aB;
    var data5$16 = this.a3;
    var suffix4$15 = this.a7;
    var suffix3$32 = this.a6;
    var suffix2$44 = this.a5;
    var suffix1$61 = this.h;
    return new $c_sci_Vector5(a$1, 1, $m_sci_VectorStatics$().ar, 1, prefix3$34, len123$34, prefix4$16, len1234$16, data5$16, suffix4$15, suffix3$32, suffix2$44, suffix1$61, length0$61);
  } else if ((this.ae < 1048576)) {
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var prefix4$17 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.az), this.aA), this.aB);
    var len1234$17 = ((1 + this.ae) | 0);
    var length0$62 = ((1 + this.j) | 0);
    var data5$17 = this.a3;
    var suffix4$16 = this.a7;
    var suffix3$33 = this.a6;
    var suffix2$45 = this.a5;
    var suffix1$62 = this.h;
    return new $c_sci_Vector5(a$2, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, prefix4$17, len1234$17, data5$17, suffix4$16, suffix3$33, suffix2$45, suffix1$62, length0$62);
  } else if ((this.a3.a.length < 30)) {
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    var data5$18 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.az), this.aA), this.aB), this.a3);
    var length0$63 = ((1 + this.j) | 0);
    var suffix4$17 = this.a7;
    var suffix3$34 = this.a6;
    var suffix2$46 = this.a5;
    var suffix1$63 = this.h;
    return new $c_sci_Vector5(a$3, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, $m_sci_VectorStatics$().dM, 1, data5$18, suffix4$17, suffix3$34, suffix2$46, suffix1$63, length0$63);
  } else {
    var a$4 = new $ac_O(1);
    a$4.a[0] = elem;
    var $x_3 = $m_sci_VectorStatics$().ar;
    var $x_2 = $m_sci_VectorStatics$().bN;
    var $x_1 = $m_sci_VectorStatics$().dM;
    var x = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.az), this.aA), this.aB);
    var a$5 = new ($d_O.r().r().r().r().r().C)(1);
    a$5.a[0] = x;
    return new $c_sci_Vector6(a$4, 1, $x_3, 1, $x_2, 1, $x_1, 1, a$5, ((1 + this.ae) | 0), $m_sci_VectorStatics$().k2, this.a3, this.a7, this.a6, this.a5, this.h, ((1 + this.j) | 0));
  }
});
$p.aO = (function(f) {
  var prefix1$61 = $m_sci_VectorStatics$().dB(this.c, f);
  var prefix2$47 = $m_sci_VectorStatics$().aP(2, this.az, f);
  var prefix3$35 = $m_sci_VectorStatics$().aP(3, this.aA, f);
  var prefix4$18 = $m_sci_VectorStatics$().aP(4, this.aB, f);
  var data5$19 = $m_sci_VectorStatics$().aP(5, this.a3, f);
  var suffix4$18 = $m_sci_VectorStatics$().aP(4, this.a7, f);
  var suffix3$35 = $m_sci_VectorStatics$().aP(3, this.a6, f);
  var suffix2$47 = $m_sci_VectorStatics$().aP(2, this.a5, f);
  var suffix1$64 = $m_sci_VectorStatics$().dB(this.h, f);
  return new $c_sci_Vector5(prefix1$61, this.aQ, prefix2$47, this.aJ, prefix3$35, this.ay, prefix4$18, this.ae, data5$19, suffix4$18, suffix3$35, suffix2$47, suffix1$64, this.j);
});
$p.dE = (function() {
  return 9;
});
$p.dT = (function(idx) {
  switch (idx) {
    case 0: {
      return this.c;
      break;
    }
    case 1: {
      return this.az;
      break;
    }
    case 2: {
      return this.aA;
      break;
    }
    case 3: {
      return this.aB;
      break;
    }
    case 4: {
      return this.a3;
      break;
    }
    case 5: {
      return this.a7;
      break;
    }
    case 6: {
      return this.a6;
      break;
    }
    case 7: {
      return this.a5;
      break;
    }
    case 8: {
      return this.h;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.cP = (function(suffix, k) {
  var suffix1b = $m_sci_VectorStatics$().gX(this.h, suffix);
  if ((suffix1b !== null)) {
    var length0$68 = ((((this.j - this.h.a.length) | 0) + suffix1b.a.length) | 0);
    return new $c_sci_Vector5(this.c, this.aQ, this.az, this.aJ, this.aA, this.ay, this.aB, this.ae, this.a3, this.a7, this.a6, this.a5, suffix1b, length0$68);
  } else {
    return $c_sci_Vector.prototype.cP.call(this, suffix, k);
  }
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.ae) | 0);
    if ((io >= 0)) {
      var i5 = ((io >>> 20) | 0);
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i5 < this.a3.a.length) ? this.a3.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.a7.a.length) ? this.a7.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.a6.a.length) ? this.a6.a[i3].a[i2].a[i1] : ((i2 < this.a5.a.length) ? this.a5.a[i2].a[i1] : this.h.a[i1]))));
    } else if ((index >= this.ay)) {
      var io$2 = ((index - this.ay) | 0);
      return this.aB.a[((io$2 >>> 15) | 0)].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.aJ)) {
      var io$3 = ((index - this.aJ) | 0);
      return this.aA.a[((io$3 >>> 10) | 0)].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.aQ)) {
      var io$4 = ((index - this.aQ) | 0);
      return this.az.a[((io$4 >>> 5) | 0)].a[(31 & io$4)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector5(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ca)));
}
var $d_sci_Vector5 = new $TypeData().i($c_sci_Vector5, "scala.collection.immutable.Vector5", ({
  ca: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_sci_Vector6(_prefix1, len1, prefix2, len12, prefix3, len123, prefix4, len1234, prefix5, len12345, data6, suffix5, suffix4, suffix3, suffix2, _suffix1, _length0) {
  this.c = null;
  this.h = null;
  this.j = 0;
  this.aC = 0;
  this.aj = null;
  this.aq = 0;
  this.ak = null;
  this.ai = 0;
  this.al = null;
  this.af = 0;
  this.am = null;
  this.a8 = 0;
  this.W = null;
  this.a1 = null;
  this.a0 = null;
  this.Z = null;
  this.Y = null;
  this.aC = len1;
  this.aj = prefix2;
  this.aq = len12;
  this.ak = prefix3;
  this.ai = len123;
  this.al = prefix4;
  this.af = len1234;
  this.am = prefix5;
  this.a8 = len12345;
  this.W = data6;
  this.a1 = suffix5;
  this.a0 = suffix4;
  this.Z = suffix3;
  this.Y = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector6.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector6;
/** @constructor */
function $h_sci_Vector6() {
}
$h_sci_Vector6.prototype = $p;
$p.s = (function(index) {
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.a8) | 0);
    if ((io >= 0)) {
      var i6 = ((io >>> 25) | 0);
      var i5 = (31 & ((io >>> 20) | 0));
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i6 < this.W.a.length) ? this.W.a[i6].a[i5].a[i4].a[i3].a[i2].a[i1] : ((i5 < this.a1.a.length) ? this.a1.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.a0.a.length) ? this.a0.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.Z.a.length) ? this.Z.a[i3].a[i2].a[i1] : ((i2 < this.Y.a.length) ? this.Y.a[i2].a[i1] : this.h.a[i1])))));
    } else if ((index >= this.af)) {
      var io$2 = ((index - this.af) | 0);
      return this.am.a[((io$2 >>> 20) | 0)].a[(31 & ((io$2 >>> 15) | 0))].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.ai)) {
      var io$3 = ((index - this.ai) | 0);
      return this.al.a[((io$3 >>> 15) | 0)].a[(31 & ((io$3 >>> 10) | 0))].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.aq)) {
      var io$4 = ((index - this.aq) | 0);
      return this.ak.a[((io$4 >>> 10) | 0)].a[(31 & ((io$4 >>> 5) | 0))].a[(31 & io$4)];
    } else if ((index >= this.aC)) {
      var io$5 = ((index - this.aC) | 0);
      return this.aj.a[((io$5 >>> 5) | 0)].a[(31 & io$5)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.fy = (function(index, elem) {
  if (((index >= 0) && (index < this.j))) {
    if ((index >= this.a8)) {
      var io = ((index - this.a8) | 0);
      var i6 = ((io >>> 25) | 0);
      var i5 = (31 & ((io >>> 20) | 0));
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      if ((i6 < this.W.a.length)) {
        var a6 = this.W;
        var a6c = a6.i();
        var a5 = a6c.a[i6];
        var a5c = a5.i();
        var a4 = a5c.a[i5];
        var a4c = a4.i();
        var a3 = a4c.a[i4];
        var a3c = a3.i();
        var a2 = a3c.a[i3];
        var a2c = a2.i();
        var a1 = a2c.a[i2];
        var a1c = a1.i();
        a1c.a[i1] = elem;
        a2c.a[i2] = a1c;
        a3c.a[i3] = a2c;
        a4c.a[i4] = a3c;
        a5c.a[i5] = a4c;
        a6c.a[i6] = a5c;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, a6c, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
      } else if ((i5 < this.a1.a.length)) {
        var a5$1 = this.a1;
        var a5c$1 = a5$1.i();
        var a4$1 = a5c$1.a[i5];
        var a4c$1 = a4$1.i();
        var a3$1 = a4c$1.a[i4];
        var a3c$1 = a3$1.i();
        var a2$1 = a3c$1.a[i3];
        var a2c$1 = a2$1.i();
        var a1$1 = a2c$1.a[i2];
        var a1c$1 = a1$1.i();
        a1c$1.a[i1] = elem;
        a2c$1.a[i2] = a1c$1;
        a3c$1.a[i3] = a2c$1;
        a4c$1.a[i4] = a3c$1;
        a5c$1.a[i5] = a4c$1;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, a5c$1, this.a0, this.Z, this.Y, this.h, this.j);
      } else if ((i4 < this.a0.a.length)) {
        var a4$2 = this.a0;
        var a4c$2 = a4$2.i();
        var a3$2 = a4c$2.a[i4];
        var a3c$2 = a3$2.i();
        var a2$2 = a3c$2.a[i3];
        var a2c$2 = a2$2.i();
        var a1$2 = a2c$2.a[i2];
        var a1c$2 = a1$2.i();
        a1c$2.a[i1] = elem;
        a2c$2.a[i2] = a1c$2;
        a3c$2.a[i3] = a2c$2;
        a4c$2.a[i4] = a3c$2;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, a4c$2, this.Z, this.Y, this.h, this.j);
      } else if ((i3 < this.Z.a.length)) {
        var a3$3 = this.Z;
        var a3c$3 = a3$3.i();
        var a2$3 = a3c$3.a[i3];
        var a2c$3 = a2$3.i();
        var a1$3 = a2c$3.a[i2];
        var a1c$3 = a1$3.i();
        a1c$3.a[i1] = elem;
        a2c$3.a[i2] = a1c$3;
        a3c$3.a[i3] = a2c$3;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, a3c$3, this.Y, this.h, this.j);
      } else if ((i2 < this.Y.a.length)) {
        var a2$4 = this.Y;
        var a2c$4 = a2$4.i();
        var a1$4 = a2c$4.a[i2];
        var a1c$4 = a1$4.i();
        a1c$4.a[i1] = elem;
        a2c$4.a[i2] = a1c$4;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, a2c$4, this.h, this.j);
      } else {
        var a1$5 = this.h;
        var a1c$5 = a1$5.i();
        a1c$5.a[i1] = elem;
        return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, a1c$5, this.j);
      }
    } else if ((index >= this.af)) {
      var io$2 = ((index - this.af) | 0);
      var a5$2 = this.am;
      var idx5 = ((io$2 >>> 20) | 0);
      var idx4 = (31 & ((io$2 >>> 15) | 0));
      var idx3 = (31 & ((io$2 >>> 10) | 0));
      var idx2 = (31 & ((io$2 >>> 5) | 0));
      var idx1 = (31 & io$2);
      var a5c$2 = a5$2.i();
      var a4$3 = a5c$2.a[idx5];
      var a4c$3 = a4$3.i();
      var a3$4 = a4c$3.a[idx4];
      var a3c$4 = a3$4.i();
      var a2$5 = a3c$4.a[idx3];
      var a2c$5 = a2$5.i();
      var a1$6 = a2c$5.a[idx2];
      var a1c$6 = a1$6.i();
      a1c$6.a[idx1] = elem;
      a2c$5.a[idx2] = a1c$6;
      a3c$4.a[idx3] = a2c$5;
      a4c$3.a[idx4] = a3c$4;
      a5c$2.a[idx5] = a4c$3;
      return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, a5c$2, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
    } else if ((index >= this.ai)) {
      var io$3 = ((index - this.ai) | 0);
      var a4$4 = this.al;
      var idx4$1 = ((io$3 >>> 15) | 0);
      var idx3$1 = (31 & ((io$3 >>> 10) | 0));
      var idx2$1 = (31 & ((io$3 >>> 5) | 0));
      var idx1$1 = (31 & io$3);
      var a4c$4 = a4$4.i();
      var a3$5 = a4c$4.a[idx4$1];
      var a3c$5 = a3$5.i();
      var a2$6 = a3c$5.a[idx3$1];
      var a2c$6 = a2$6.i();
      var a1$7 = a2c$6.a[idx2$1];
      var a1c$7 = a1$7.i();
      a1c$7.a[idx1$1] = elem;
      a2c$6.a[idx2$1] = a1c$7;
      a3c$5.a[idx3$1] = a2c$6;
      a4c$4.a[idx4$1] = a3c$5;
      return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, a4c$4, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
    } else if ((index >= this.aq)) {
      var io$4 = ((index - this.aq) | 0);
      var a3$6 = this.ak;
      var idx3$2 = ((io$4 >>> 10) | 0);
      var idx2$2 = (31 & ((io$4 >>> 5) | 0));
      var idx1$2 = (31 & io$4);
      var a3c$6 = a3$6.i();
      var a2$7 = a3c$6.a[idx3$2];
      var a2c$7 = a2$7.i();
      var a1$8 = a2c$7.a[idx2$2];
      var a1c$8 = a1$8.i();
      a1c$8.a[idx1$2] = elem;
      a2c$7.a[idx2$2] = a1c$8;
      a3c$6.a[idx3$2] = a2c$7;
      return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, a3c$6, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
    } else if ((index >= this.aC)) {
      var io$5 = ((index - this.aC) | 0);
      var a2$8 = this.aj;
      var idx2$3 = ((io$5 >>> 5) | 0);
      var idx1$3 = (31 & io$5);
      var a2c$8 = a2$8.i();
      var a1$9 = a2c$8.a[idx2$3];
      var a1c$9 = a1$9.i();
      a1c$9.a[idx1$3] = elem;
      a2c$8.a[idx2$3] = a1c$9;
      return new $c_sci_Vector6(this.c, this.aC, a2c$8, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
    } else {
      var a1$10 = this.c;
      var a1c$10 = a1$10.i();
      a1c$10.a[index] = elem;
      return new $c_sci_Vector6(a1c$10, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, this.h, this.j);
    }
  } else {
    throw this.br(index);
  }
});
$p.ca = (function(elem) {
  if ((this.h.a.length < 32)) {
    var suffix1$79 = $m_sci_VectorStatics$().gY(this.h, elem);
    var length0$79 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, suffix1$79, length0$79);
  } else if ((this.Y.a.length < 31)) {
    var suffix2$63 = $m_sci_VectorStatics$().F(this.Y, this.h);
    var a = new $ac_O(1);
    a.a[0] = elem;
    var length0$80 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, suffix2$63, a, length0$80);
  } else if ((this.Z.a.length < 31)) {
    var suffix3$52 = $m_sci_VectorStatics$().F(this.Z, $m_sci_VectorStatics$().F(this.Y, this.h));
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var length0$81 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, suffix3$52, $m_sci_VectorStatics$().ar, a$1, length0$81);
  } else if ((this.a0.a.length < 31)) {
    var suffix4$36 = $m_sci_VectorStatics$().F(this.a0, $m_sci_VectorStatics$().F(this.Z, $m_sci_VectorStatics$().F(this.Y, this.h)));
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var length0$82 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, suffix4$36, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$2, length0$82);
  } else if ((this.a1.a.length < 31)) {
    var suffix5$15 = $m_sci_VectorStatics$().F(this.a1, $m_sci_VectorStatics$().F(this.a0, $m_sci_VectorStatics$().F(this.Z, $m_sci_VectorStatics$().F(this.Y, this.h))));
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    var length0$83 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, suffix5$15, $m_sci_VectorStatics$().dM, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$3, length0$83);
  } else if ((this.W.a.length < 62)) {
    var data6$16 = $m_sci_VectorStatics$().F(this.W, $m_sci_VectorStatics$().F(this.a1, $m_sci_VectorStatics$().F(this.a0, $m_sci_VectorStatics$().F(this.Z, $m_sci_VectorStatics$().F(this.Y, this.h)))));
    var a$4 = new $ac_O(1);
    a$4.a[0] = elem;
    var length0$84 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, data6$16, $m_sci_VectorStatics$().hC, $m_sci_VectorStatics$().dM, $m_sci_VectorStatics$().bN, $m_sci_VectorStatics$().ar, a$4, length0$84);
  } else {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
});
$p.gr = (function(elem) {
  if ((this.aC < 32)) {
    var prefix1$81 = $m_sci_VectorStatics$().gZ(elem, this.c);
    var len1$75 = ((1 + this.aC) | 0);
    var len12$68 = ((1 + this.aq) | 0);
    var len123$56 = ((1 + this.ai) | 0);
    var len1234$39 = ((1 + this.af) | 0);
    var len12345$17 = ((1 + this.a8) | 0);
    var length0$85 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(prefix1$81, len1$75, this.aj, len12$68, this.ak, len123$56, this.al, len1234$39, this.am, len12345$17, this.W, this.a1, this.a0, this.Z, this.Y, this.h, length0$85);
  } else if ((this.aq < 1024)) {
    var a = new $ac_O(1);
    a.a[0] = elem;
    var prefix2$69 = $m_sci_VectorStatics$().z(this.c, this.aj);
    var len12$69 = ((1 + this.aq) | 0);
    var len123$57 = ((1 + this.ai) | 0);
    var len1234$40 = ((1 + this.af) | 0);
    var len12345$18 = ((1 + this.a8) | 0);
    var length0$86 = ((1 + this.j) | 0);
    return new $c_sci_Vector6(a, 1, prefix2$69, len12$69, this.ak, len123$57, this.al, len1234$40, this.am, len12345$18, this.W, this.a1, this.a0, this.Z, this.Y, this.h, length0$86);
  } else if ((this.ai < 32768)) {
    var a$1 = new $ac_O(1);
    a$1.a[0] = elem;
    var prefix3$58 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.aj), this.ak);
    var len123$58 = ((1 + this.ai) | 0);
    var len1234$41 = ((1 + this.af) | 0);
    var len12345$19 = ((1 + this.a8) | 0);
    var length0$87 = ((1 + this.j) | 0);
    var prefix4$41 = this.al;
    var prefix5$19 = this.am;
    var data6$19 = this.W;
    var suffix5$18 = this.a1;
    var suffix4$39 = this.a0;
    var suffix3$55 = this.Z;
    var suffix2$66 = this.Y;
    var suffix1$87 = this.h;
    return new $c_sci_Vector6(a$1, 1, $m_sci_VectorStatics$().ar, 1, prefix3$58, len123$58, prefix4$41, len1234$41, prefix5$19, len12345$19, data6$19, suffix5$18, suffix4$39, suffix3$55, suffix2$66, suffix1$87, length0$87);
  } else if ((this.af < 1048576)) {
    var a$2 = new $ac_O(1);
    a$2.a[0] = elem;
    var prefix4$42 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.aj), this.ak), this.al);
    var len1234$42 = ((1 + this.af) | 0);
    var len12345$20 = ((1 + this.a8) | 0);
    var length0$88 = ((1 + this.j) | 0);
    var prefix5$20 = this.am;
    var data6$20 = this.W;
    var suffix5$19 = this.a1;
    var suffix4$40 = this.a0;
    var suffix3$56 = this.Z;
    var suffix2$67 = this.Y;
    var suffix1$88 = this.h;
    return new $c_sci_Vector6(a$2, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, prefix4$42, len1234$42, prefix5$20, len12345$20, data6$20, suffix5$19, suffix4$40, suffix3$56, suffix2$67, suffix1$88, length0$88);
  } else if ((this.a8 < 33554432)) {
    var a$3 = new $ac_O(1);
    a$3.a[0] = elem;
    var prefix5$21 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.aj), this.ak), this.al), this.am);
    var len12345$21 = ((1 + this.a8) | 0);
    var length0$89 = ((1 + this.j) | 0);
    var data6$21 = this.W;
    var suffix5$20 = this.a1;
    var suffix4$41 = this.a0;
    var suffix3$57 = this.Z;
    var suffix2$68 = this.Y;
    var suffix1$89 = this.h;
    return new $c_sci_Vector6(a$3, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, $m_sci_VectorStatics$().dM, 1, prefix5$21, len12345$21, data6$21, suffix5$20, suffix4$41, suffix3$57, suffix2$68, suffix1$89, length0$89);
  } else if ((this.W.a.length < 62)) {
    var a$4 = new $ac_O(1);
    a$4.a[0] = elem;
    var data6$22 = $m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z($m_sci_VectorStatics$().z(this.c, this.aj), this.ak), this.al), this.am), this.W);
    var length0$90 = ((1 + this.j) | 0);
    var suffix5$21 = this.a1;
    var suffix4$42 = this.a0;
    var suffix3$58 = this.Z;
    var suffix2$69 = this.Y;
    var suffix1$90 = this.h;
    return new $c_sci_Vector6(a$4, 1, $m_sci_VectorStatics$().ar, 1, $m_sci_VectorStatics$().bN, 1, $m_sci_VectorStatics$().dM, 1, $m_sci_VectorStatics$().hC, 1, data6$22, suffix5$21, suffix4$42, suffix3$58, suffix2$69, suffix1$90, length0$90);
  } else {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
});
$p.aO = (function(f) {
  var prefix1$87 = $m_sci_VectorStatics$().dB(this.c, f);
  var prefix2$70 = $m_sci_VectorStatics$().aP(2, this.aj, f);
  var prefix3$59 = $m_sci_VectorStatics$().aP(3, this.ak, f);
  var prefix4$43 = $m_sci_VectorStatics$().aP(4, this.al, f);
  var prefix5$22 = $m_sci_VectorStatics$().aP(5, this.am, f);
  var data6$23 = $m_sci_VectorStatics$().aP(6, this.W, f);
  var suffix5$22 = $m_sci_VectorStatics$().aP(5, this.a1, f);
  var suffix4$43 = $m_sci_VectorStatics$().aP(4, this.a0, f);
  var suffix3$59 = $m_sci_VectorStatics$().aP(3, this.Z, f);
  var suffix2$70 = $m_sci_VectorStatics$().aP(2, this.Y, f);
  var suffix1$91 = $m_sci_VectorStatics$().dB(this.h, f);
  return new $c_sci_Vector6(prefix1$87, this.aC, prefix2$70, this.aq, prefix3$59, this.ai, prefix4$43, this.af, prefix5$22, this.a8, data6$23, suffix5$22, suffix4$43, suffix3$59, suffix2$70, suffix1$91, this.j);
});
$p.dE = (function() {
  return 11;
});
$p.dT = (function(idx) {
  switch (idx) {
    case 0: {
      return this.c;
      break;
    }
    case 1: {
      return this.aj;
      break;
    }
    case 2: {
      return this.ak;
      break;
    }
    case 3: {
      return this.al;
      break;
    }
    case 4: {
      return this.am;
      break;
    }
    case 5: {
      return this.W;
      break;
    }
    case 6: {
      return this.a1;
      break;
    }
    case 7: {
      return this.a0;
      break;
    }
    case 8: {
      return this.Z;
      break;
    }
    case 9: {
      return this.Y;
      break;
    }
    case 10: {
      return this.h;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.cP = (function(suffix, k) {
  var suffix1b = $m_sci_VectorStatics$().gX(this.h, suffix);
  if ((suffix1b !== null)) {
    var length0$95 = ((((this.j - this.h.a.length) | 0) + suffix1b.a.length) | 0);
    return new $c_sci_Vector6(this.c, this.aC, this.aj, this.aq, this.ak, this.ai, this.al, this.af, this.am, this.a8, this.W, this.a1, this.a0, this.Z, this.Y, suffix1b, length0$95);
  } else {
    return $c_sci_Vector.prototype.cP.call(this, suffix, k);
  }
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.j))) {
    var io = ((index - this.a8) | 0);
    if ((io >= 0)) {
      var i6 = ((io >>> 25) | 0);
      var i5 = (31 & ((io >>> 20) | 0));
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i6 < this.W.a.length) ? this.W.a[i6].a[i5].a[i4].a[i3].a[i2].a[i1] : ((i5 < this.a1.a.length) ? this.a1.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.a0.a.length) ? this.a0.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.Z.a.length) ? this.Z.a[i3].a[i2].a[i1] : ((i2 < this.Y.a.length) ? this.Y.a[i2].a[i1] : this.h.a[i1])))));
    } else if ((index >= this.af)) {
      var io$2 = ((index - this.af) | 0);
      return this.am.a[((io$2 >>> 20) | 0)].a[(31 & ((io$2 >>> 15) | 0))].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.ai)) {
      var io$3 = ((index - this.ai) | 0);
      return this.al.a[((io$3 >>> 15) | 0)].a[(31 & ((io$3 >>> 10) | 0))].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.aq)) {
      var io$4 = ((index - this.aq) | 0);
      return this.ak.a[((io$4 >>> 10) | 0)].a[(31 & ((io$4 >>> 5) | 0))].a[(31 & io$4)];
    } else if ((index >= this.aC)) {
      var io$5 = ((index - this.aC) | 0);
      return this.aj.a[((io$5 >>> 5) | 0)].a[(31 & io$5)];
    } else {
      return this.c.a[index];
    }
  } else {
    throw this.br(index);
  }
});
$p.ft = (function(elem) {
  return this.ca(elem);
});
$p.aY = (function(f) {
  return this.aO(f);
});
function $isArrayOf_sci_Vector6(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cb)));
}
var $d_sci_Vector6 = new $TypeData().i($c_sci_Vector6, "scala.collection.immutable.Vector6", ({
  cb: 1,
  ao: 1,
  aq: 1,
  ai: 1,
  y: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  u: 1,
  w: 1,
  v: 1,
  o: 1,
  r: 1,
  H: 1,
  B: 1,
  l: 1,
  p: 1,
  z: 1,
  a: 1,
  I: 1
}));
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.cK = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, $ct_jl_StringBuilder__(new $c_jl_StringBuilder()));
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.cK = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.bq = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
$p.bj = (function(size) {
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.cK.k();
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.gq = (function() {
  return $ct_scm_GrowableBuilder__scm_Growable__(new $c_scm_GrowableBuilder(), $ct_scm_StringBuilder__(new $c_scm_StringBuilder()));
});
$p.k = (function() {
  return this.cK.k();
});
$p.q = (function() {
  return this.cK.k();
});
$p.oj = (function(x) {
  var this$1 = this.cK;
  var str = $cToS(x);
  this$1.v = (this$1.v + str);
  return this;
});
$p.t = (function() {
  return this.cK.v;
});
$p.g = (function() {
  return (this.cK.k() === 0);
});
$p.s = (function(i) {
  return $bC(this.cK.mu(i));
});
$p.l = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.cK.mu(i));
});
$p.aa = (function(elem) {
  return this.oj($uC(elem));
});
$p.aS = (function() {
  return this.cK.v;
});
$p.aN = (function() {
  return $m_scm_IndexedSeq$();
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  g7: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  K: 1,
  aj: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  aO: 1,
  a: 1
}));
function $isArrayOf_scm_LinkedHashMap(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.fR)));
}
function $p_scm_ListBuffer__copyElems__V($thiz) {
  var buf = new $c_scm_ListBuffer().kT($thiz);
  $thiz.dq = buf.dq;
  $thiz.ex = buf.ex;
  $thiz.iM = false;
}
function $p_scm_ListBuffer__ensureUnaliased__V($thiz) {
  $thiz.iN = ((1 + $thiz.iN) | 0);
  if ($thiz.iM) {
    $p_scm_ListBuffer__copyElems__V($thiz);
  }
}
/** @constructor */
function $c_scm_ListBuffer() {
  this.iN = 0;
  this.dq = null;
  this.ex = null;
  this.iM = false;
  this.dr = 0;
  this.iN = 0;
  this.dq = $m_sci_Nil$();
  this.ex = null;
  this.iM = false;
  this.dr = 0;
}
$p = $c_scm_ListBuffer.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_scm_ListBuffer;
/** @constructor */
function $h_scm_ListBuffer() {
}
$h_scm_ListBuffer.prototype = $p;
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.bj = (function(size) {
});
$p.d = (function() {
  return new $c_scm_MutationTracker$CheckedIterator(this.dq.d(), new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.iN)));
});
$p.d5 = (function() {
  return $m_scm_ListBuffer$();
});
$p.s = (function(i) {
  return $f_sc_LinearSeqOps__apply__I__O(this.dq, i);
});
$p.k = (function() {
  return this.dr;
});
$p.q = (function() {
  return this.dr;
});
$p.g = (function() {
  return (this.dr === 0);
});
$p.np = (function() {
  this.iM = (!this.g());
  return this.dq;
});
$p.oq = (function(elem) {
  $p_scm_ListBuffer__ensureUnaliased__V(this);
  var last1 = new $c_sci_$colon$colon(elem, $m_sci_Nil$());
  if ((this.dr === 0)) {
    this.dq = last1;
  } else {
    var x$proxy2 = this.ex;
    if ((x$proxy2 === null)) {
      $m_sr_Scala3RunTime$().A();
    }
    x$proxy2.el = last1;
  }
  this.ex = last1;
  this.dr = ((1 + this.dr) | 0);
  return this;
});
$p.kT = (function(xs) {
  var it = xs.d();
  if (it.n()) {
    var len = 1;
    var last0 = new $c_sci_$colon$colon(it.f(), $m_sci_Nil$());
    this.dq = last0;
    while (it.n()) {
      var last1 = new $c_sci_$colon$colon(it.f(), $m_sci_Nil$());
      last0.el = last1;
      last0 = last1;
      len = ((1 + len) | 0);
    }
    this.dr = len;
    this.ex = last0;
  }
  return this;
});
$p.of = (function(xs) {
  var it = xs.d();
  if (it.n()) {
    var fresh = new $c_scm_ListBuffer().kT(it);
    $p_scm_ListBuffer__ensureUnaliased__V(this);
    if ((this.dr === 0)) {
      this.dq = fresh.dq;
    } else {
      var x$proxy3 = this.ex;
      if ((x$proxy3 === null)) {
        $m_sr_Scala3RunTime$().A();
      }
      x$proxy3.el = fresh.dq;
    }
    this.ex = fresh.ex;
    this.dr = ((this.dr + fresh.dr) | 0);
  }
  return this;
});
$p.bd = (function() {
  return "ListBuffer";
});
$p.aN = (function() {
  return $m_scm_ListBuffer$();
});
$p.l = (function(v1) {
  var i = (v1 | 0);
  return $f_sc_LinearSeqOps__apply__I__O(this.dq, i);
});
$p.aS = (function() {
  return this.np();
});
$p.aa = (function(elem) {
  return this.oq(elem);
});
$p.bq = (function(elems) {
  return this.of(elems);
});
function $isArrayOf_scm_ListBuffer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cq)));
}
var $d_scm_ListBuffer = new $TypeData().i($c_scm_ListBuffer, "scala.collection.mutable.ListBuffer", ({
  cq: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  l: 1,
  p: 1,
  K: 1,
  aj: 1,
  a: 1,
  I: 1
}));
function $ct_scm_ArrayBuffer__AO__I__($thiz, initialElements, initialSize) {
  $thiz.fY = 0;
  $thiz.as = initialElements;
  $thiz.G = initialSize;
  return $thiz;
}
function $ct_scm_ArrayBuffer__($thiz) {
  $ct_scm_ArrayBuffer__AO__I__($thiz, new $ac_O(16), 0);
  return $thiz;
}
function $p_scm_ArrayBuffer__foldl__I__I__O__F2__O($thiz, start, end, z, op) {
  var z$tailLocal1 = z;
  var start$tailLocal1 = start;
  while (true) {
    if ((start$tailLocal1 === end)) {
      return z$tailLocal1;
    } else {
      var start$tailLocal1$tmp1 = ((1 + start$tailLocal1) | 0);
      var z$tailLocal1$tmp1 = op.ah(z$tailLocal1, $thiz.as.a[start$tailLocal1]);
      start$tailLocal1 = start$tailLocal1$tmp1;
      z$tailLocal1 = z$tailLocal1$tmp1;
    }
  }
}
/** @constructor */
function $c_scm_ArrayBuffer() {
  this.fY = 0;
  this.as = null;
  this.G = 0;
}
$p = $c_scm_ArrayBuffer.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_scm_ArrayBuffer;
/** @constructor */
function $h_scm_ArrayBuffer() {
}
$h_scm_ArrayBuffer.prototype = $p;
$p.d = (function() {
  return this.l1().d();
});
$p.c2 = (function() {
  return this.l1().c2();
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = this.G;
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.q = (function() {
  return this.G;
});
$p.j9 = (function(n) {
  this.as = $m_scm_ArrayBuffer$().ne(this.as, this.G, n);
});
$p.bj = (function(size) {
  if (((size > this.G) && (size >= 1))) {
    this.j9(size);
  }
});
$p.s = (function(n) {
  var hi = ((1 + n) | 0);
  if ((n < 0)) {
    throw $m_scg_CommonErrors$().fv(n, ((this.G - 1) | 0));
  }
  if ((hi > this.G)) {
    throw $m_scg_CommonErrors$().fv(((hi - 1) | 0), ((this.G - 1) | 0));
  }
  return this.as.a[n];
});
$p.k = (function() {
  return this.G;
});
$p.l1 = (function() {
  return new $c_scm_ArrayBufferView(this, new $c_sr_AbstractFunction0_$$Lambda$07eded5776954a9c145e92c329afd52873ad179c((() => this.fY)));
});
$p.d5 = (function() {
  return $m_scm_ArrayBuffer$();
});
$p.on = (function(elem) {
  this.fY = ((1 + this.fY) | 0);
  var newSize = ((1 + this.G) | 0);
  if ((this.as.a.length <= ((newSize - 1) | 0))) {
    this.j9(newSize);
  }
  this.G = newSize;
  this.as.a[((newSize - 1) | 0)] = elem;
  return this;
});
$p.mi = (function(elems) {
  if ((elems instanceof $c_scm_ArrayBuffer)) {
    var elemsLength = elems.G;
    if ((elemsLength > 0)) {
      this.fY = ((1 + this.fY) | 0);
      this.j9(((this.G + elemsLength) | 0));
      $m_s_Array$().dP(elems.as, 0, this.as, this.G, elemsLength);
      this.G = ((this.G + elemsLength) | 0);
    }
  } else {
    $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
  }
  return this;
});
$p.bd = (function() {
  return "ArrayBuffer";
});
$p.bb = (function(xs, start, len) {
  var srcLen = this.G;
  var destLen = $m_jl_reflect_Array$().R(xs);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((start < 0) ? destLen : ((destLen - start) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var copied = ((total < 0) ? 0 : total);
  if ((copied > 0)) {
    $m_s_Array$().dP(this.as, 0, xs, start, copied);
  }
  return copied;
});
$p.dQ = (function(z, op) {
  return $p_scm_ArrayBuffer__foldl__I__I__O__F2__O(this, 0, this.G, z, op);
});
$p.ec = (function(op) {
  return ((this.G > 0) ? $p_scm_ArrayBuffer__foldl__I__I__O__F2__O(this, 1, this.G, this.as.a[0], op) : $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op));
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.aN = (function() {
  return $m_scm_ArrayBuffer$();
});
$p.aa = (function(elem) {
  return this.on(elem);
});
$p.bq = (function(elems) {
  return this.mi(elems);
});
function $isArrayOf_scm_ArrayBuffer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b0)));
}
var $d_scm_ArrayBuffer = new $TypeData().i($c_scm_ArrayBuffer, "scala.collection.mutable.ArrayBuffer", ({
  b0: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  aB: 1,
  l: 1,
  p: 1,
  a: 1,
  I: 1
}));
function $ct_sjs_js_WrappedArray__sjs_js_Array__($thiz, array) {
  $thiz.fg = array;
  return $thiz;
}
function $ct_sjs_js_WrappedArray__($thiz) {
  $ct_sjs_js_WrappedArray__sjs_js_Array__($thiz, []);
  return $thiz;
}
/** @constructor */
function $c_sjs_js_WrappedArray() {
  this.fg = null;
}
$p = $c_sjs_js_WrappedArray.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_sjs_js_WrappedArray;
/** @constructor */
function $h_sjs_js_WrappedArray() {
}
$h_sjs_js_WrappedArray.prototype = $p;
$p.bj = (function(size) {
});
$p.bd = (function() {
  return "IndexedSeq";
});
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.aY = (function(f) {
  return $f_sc_IndexedSeqOps__map__F1__O(this, f);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var x = (this.fg.length | 0);
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.d5 = (function() {
  return $m_sjs_js_WrappedArray$();
});
$p.s = (function(index) {
  return this.fg[index];
});
$p.k = (function() {
  return (this.fg.length | 0);
});
$p.q = (function() {
  return (this.fg.length | 0);
});
$p.bX = (function() {
  return "WrappedArray";
});
$p.aS = (function() {
  return this;
});
$p.aa = (function(elem) {
  this.fg.push(elem);
  return this;
});
$p.l = (function(v1) {
  var index = (v1 | 0);
  return this.fg[index];
});
$p.aN = (function() {
  return $m_sjs_js_WrappedArray$();
});
var $d_sjs_js_WrappedArray = new $TypeData().i($c_sjs_js_WrappedArray, "scala.scalajs.js.WrappedArray", ({
  hp: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  p: 1,
  l: 1,
  O: 1,
  o: 1,
  r: 1,
  P: 1,
  aB: 1,
  K: 1,
  a: 1
}));
function $ct_scm_ArrayDeque__AO__I__I__($thiz, array, start, end) {
  $thiz.Q = array;
  $thiz.aV = start;
  $thiz.aU = end;
  $p_scm_ArrayDeque__reset__AO__I__I__V($thiz, $thiz.Q, $thiz.aV, $thiz.aU);
  return $thiz;
}
function $p_scm_ArrayDeque__reset__AO__I__I__V($thiz, array, start, end) {
  if (((array.a.length & ((array.a.length - 1) | 0)) !== 0)) {
    $m_sr_Scala3RunTime$().oB("Array.length must be power of 2");
  }
  var until = array.a.length;
  if (((start < 0) || (start >= until))) {
    throw $m_scg_CommonErrors$().fv(start, ((until - 1) | 0));
  }
  var until$1 = array.a.length;
  if (((end < 0) || (end >= until$1))) {
    throw $m_scg_CommonErrors$().fv(end, ((until$1 - 1) | 0));
  }
  $thiz.Q = array;
  $thiz.aV = start;
  $thiz.aU = end;
}
function $ct_scm_ArrayDeque__I__($thiz, initialSize) {
  $ct_scm_ArrayDeque__AO__I__I__($thiz, $m_scm_ArrayDeque$().j7(initialSize), 0, 0);
  return $thiz;
}
function $p_scm_ArrayDeque__resize__I__V($thiz, len) {
  if (((len >= $thiz.Q.a.length) || (($thiz.Q.a.length > 16) && ((($thiz.Q.a.length - len) | 0) > len)))) {
    var idx = $thiz.aV;
    var n = ((($thiz.aU - idx) | 0) & (($thiz.Q.a.length - 1) | 0));
    $p_scm_ArrayDeque__reset__AO__I__I__V($thiz, $f_scm_ArrayDequeOps__copySliceToArray__I__O__I__I__O($thiz, 0, $m_scm_ArrayDeque$().j7(len), 0, n), 0, n);
  }
}
/** @constructor */
function $c_scm_ArrayDeque() {
  this.Q = null;
  this.aV = 0;
  this.aU = 0;
}
$p = $c_scm_ArrayDeque.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_scm_ArrayDeque;
/** @constructor */
function $h_scm_ArrayDeque() {
}
$h_scm_ArrayDeque.prototype = $p;
$p.d = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.c2 = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewReverseIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewReverseIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.d7 = (function() {
  return new $c_sc_IndexedSeqView$Reverse(this);
});
$p.w = (function() {
  return $f_sc_IndexedSeqOps__head__O(this);
});
$p.bs = (function(len) {
  var idx = this.aV;
  var x = (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0));
  return ((((x > len) | 0) - ((x < len) | 0)) | 0);
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.dw = (function(suffix) {
  return $f_sc_StrictOptimizedSeqOps__appendedAll__sc_IterableOnce__O(this, suffix);
});
$p.q = (function() {
  var idx = this.aV;
  return (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0));
});
$p.s = (function(idx) {
  var idx$1 = this.aV;
  var until = (((this.aU - idx$1) | 0) & ((this.Q.a.length - 1) | 0));
  if (((idx < 0) || (idx >= until))) {
    throw $m_scg_CommonErrors$().fv(idx, ((until - 1) | 0));
  }
  return this.Q.a[(((this.aV + idx) | 0) & ((this.Q.a.length - 1) | 0))];
});
$p.j5 = (function(elem) {
  var idx = this.aV;
  var hint = ((1 + (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0))) | 0);
  var idx$1 = this.aV;
  if (((hint > (((this.aU - idx$1) | 0) & ((this.Q.a.length - 1) | 0))) && (hint >= this.Q.a.length))) {
    $p_scm_ArrayDeque__resize__I__V(this, hint);
  }
  this.Q.a[this.aU] = elem;
  this.aU = (((1 + this.aU) | 0) & ((this.Q.a.length - 1) | 0));
  return this;
});
$p.j4 = (function(elems) {
  matchResult2: {
    var x2 = elems.q();
    if ((x2 > 0)) {
      var idx = this.aV;
      var hint = ((x2 + (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0))) | 0);
      var idx$1 = this.aV;
      if (((hint > (((this.aU - idx$1) | 0) & ((this.Q.a.length - 1) | 0))) && (hint >= this.Q.a.length))) {
        $p_scm_ArrayDeque__resize__I__V(this, hint);
      }
      var this$1 = elems.d();
      while (this$1.n()) {
        var x0 = this$1.f();
        this.Q.a[this.aU] = x0;
        this.aU = (((1 + this.aU) | 0) & ((this.Q.a.length - 1) | 0));
      }
      break matchResult2;
    }
    var this$2 = elems.d();
    while (this$2.n()) {
      this.j5(this$2.f());
    }
  }
  return this;
});
$p.q3 = (function(resizeInternalRepr) {
  if (this.g()) {
    throw new $c_ju_NoSuchElementException("empty collection");
  } else {
    var elem = this.Q.a[this.aV];
    this.Q.a[this.aV] = null;
    this.aV = (((1 + this.aV) | 0) & ((this.Q.a.length - 1) | 0));
    if (resizeInternalRepr) {
      var idx = this.aV;
      $p_scm_ArrayDeque__resize__I__V(this, (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0)));
    }
    return elem;
  }
});
$p.k = (function() {
  var idx = this.aV;
  return (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0));
});
$p.g = (function() {
  return (this.aV === this.aU);
});
$p.d5 = (function() {
  return $m_scm_ArrayDeque$();
});
$p.bb = (function(dest, destStart, len) {
  var idx = this.aV;
  var srcLen = (((this.aU - idx) | 0) & ((this.Q.a.length - 1) | 0));
  var destLen = $m_jl_reflect_Array$().R(dest);
  var limit = ((len < srcLen) ? len : srcLen);
  var capacity = ((destStart < 0) ? destLen : ((destLen - destStart) | 0));
  var total = ((capacity < limit) ? capacity : limit);
  var copied = ((total < 0) ? 0 : total);
  if ((copied > 0)) {
    $f_scm_ArrayDequeOps__copySliceToArray__I__O__I__I__O(this, 0, dest, destStart, len);
  }
  return copied;
});
$p.bd = (function() {
  return "ArrayDeque";
});
$p.l = (function(v1) {
  return this.s((v1 | 0));
});
$p.aa = (function(elem) {
  return this.j5(elem);
});
$p.bq = (function(elems) {
  return this.j4(elems);
});
$p.aN = (function() {
  return this.d5();
});
var $d_scm_ArrayDeque = new $TypeData().i($c_scm_ArrayDeque, "scala.collection.mutable.ArrayDeque", ({
  cd: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  aB: 1,
  l: 1,
  p: 1,
  ce: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_scm_PriorityQueue$ResizableArrayAccess() {
  this.fY = 0;
  this.as = null;
  this.G = 0;
  $ct_scm_ArrayBuffer__(this);
}
$p = $c_scm_PriorityQueue$ResizableArrayAccess.prototype = new $h_scm_ArrayBuffer();
$p.constructor = $c_scm_PriorityQueue$ResizableArrayAccess;
/** @constructor */
function $h_scm_PriorityQueue$ResizableArrayAccess() {
}
$h_scm_PriorityQueue$ResizableArrayAccess.prototype = $p;
$p.n4 = (function(n) {
  $c_scm_ArrayBuffer.prototype.j9.call(this, ((this.G + n) | 0));
});
$p.pW = (function(a, b) {
  var h = this.as.a[a];
  this.as.a[a] = this.as.a[b];
  this.as.a[b] = h;
});
var $d_scm_PriorityQueue$ResizableArrayAccess = new $TypeData().i($c_scm_PriorityQueue$ResizableArrayAccess, "scala.collection.mutable.PriorityQueue$ResizableArrayAccess", ({
  fX: 1,
  b0: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  aB: 1,
  l: 1,
  p: 1,
  a: 1,
  I: 1
}));
/** @constructor */
function $c_scm_Queue(initialSize) {
  this.Q = null;
  this.aV = 0;
  this.aU = 0;
  $ct_scm_ArrayDeque__AO__I__I__(this, $m_scm_ArrayDeque$().j7(initialSize), 0, 0);
}
$p = $c_scm_Queue.prototype = new $h_scm_ArrayDeque();
$p.constructor = $c_scm_Queue;
/** @constructor */
function $h_scm_Queue() {
}
$h_scm_Queue.prototype = $p;
$p.d5 = (function() {
  return $m_scm_Queue$();
});
$p.bd = (function() {
  return "Queue";
});
$p.aN = (function() {
  return $m_scm_Queue$();
});
var $d_scm_Queue = new $TypeData().i($c_scm_Queue, "scala.collection.mutable.Queue", ({
  fY: 1,
  cd: 1,
  as: 1,
  J: 1,
  n: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  k: 1,
  c: 1,
  m: 1,
  F: 1,
  x: 1,
  E: 1,
  M: 1,
  L: 1,
  C: 1,
  D: 1,
  ak: 1,
  at: 1,
  o: 1,
  r: 1,
  P: 1,
  O: 1,
  aB: 1,
  l: 1,
  p: 1,
  ce: 1,
  a: 1,
  I: 1
}));
function $ct_scm_TreeMap__scm_RedBlackTree$Tree__s_math_Ordering__($thiz, tree, ordering) {
  $thiz.g1 = tree;
  $thiz.g0 = ordering;
  return $thiz;
}
function $ct_scm_TreeMap__s_math_Ordering__($thiz, ord) {
  $ct_scm_TreeMap__scm_RedBlackTree$Tree__s_math_Ordering__($thiz, new $c_scm_RedBlackTree$Tree(null, 0), ord);
  return $thiz;
}
/** @constructor */
function $c_scm_TreeMap() {
  this.g1 = null;
  this.g0 = null;
}
$p = $c_scm_TreeMap.prototype = new $h_scm_AbstractMap();
$p.constructor = $c_scm_TreeMap;
/** @constructor */
function $h_scm_TreeMap() {
}
$h_scm_TreeMap.prototype = $p;
$p.bd = (function() {
  return "SortedMap";
});
$p.m = (function(that) {
  return $f_sc_SortedMap__equals__O__Z(this, that);
});
$p.aY = (function(f) {
  return $f_sc_StrictOptimizedIterableOps__map__F1__O(this, f);
});
$p.d = (function() {
  return (this.g() ? $m_sc_Iterator$().C : new $c_scm_RedBlackTree$EntriesIterator(this.g1, $m_s_None$(), $m_s_None$(), this.g0));
});
$p.ot = (function(elem) {
  $m_scm_RedBlackTree$().pw(this.g1, elem.J(), elem.D(), this.g0);
  return this;
});
$p.cl = (function(key) {
  return $m_scm_RedBlackTree$().pn(this.g1, key, this.g0);
});
$p.dz = (function(f) {
  $m_scm_RedBlackTree$().pc(this.g1, f);
});
$p.an = (function() {
  return this.g1.iP;
});
$p.q = (function() {
  return this.an();
});
$p.g = (function() {
  return $m_scm_RedBlackTree$().px(this.g1);
});
$p.bX = (function() {
  return "TreeMap";
});
$p.aa = (function(elem) {
  return this.ot(elem);
});
var $d_scm_TreeMap = new $TypeData().i($c_scm_TreeMap, "scala.collection.mutable.TreeMap", ({
  g8: 1,
  cc: 1,
  a9: 1,
  h: 1,
  b: 1,
  d: 1,
  g: 1,
  f: 1,
  e: 1,
  i: 1,
  j: 1,
  ab: 1,
  aa: 1,
  c: 1,
  a2: 1,
  F: 1,
  x: 1,
  E: 1,
  C: 1,
  D: 1,
  K: 1,
  ak: 1,
  cr: 1,
  aL: 1,
  eu: 1,
  et: 1,
  es: 1,
  aU: 1,
  g6: 1,
  g5: 1,
  l: 1,
  aV: 1,
  ew: 1,
  a: 1,
  I: 1
}));
var $t_Lfairweir_core_Rejection$__UnknownTenant = null;
var $t_Lfairweir_core_Rejection$__QueueFull = null;
var $t_Lfairweir_sim_Simulation$Event$__Wake = null;
var $t_Lfairweir_sim_Strategy$__Direct = null;
var $t_Lfairweir_sim_Strategy$__SharedQueue = null;
var $t_Lfairweir_sim_Strategy$__Fair = null;
$s_Lfairweir_lab_Lab__main__AT__V(new ($d_T.r().C)([]));
}).call(this);
//# sourceMappingURL=main.js.map
