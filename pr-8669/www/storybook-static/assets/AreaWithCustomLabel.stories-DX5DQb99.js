import{R as r}from"./iframe-Dtz36kF9.js";import{R as c}from"./zIndexSlice-C95KQRU9.js";import{C as d}from"./ComposedChart-Burfiz0m.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-bVpsM8Cp.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cucm-EkH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DbcOLvSI.js";import"./index-DxzK5kKc.js";import"./index-CGMuCvrm.js";import"./RechartsWrapper-C7riDdME.js";import"./axisSelectors-C2UrAbNp.js";import"./polarAxisSelectors-DtRZKdV4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CgLK5BIJ.js";import"./index-CYFAlnbt.js";import"./renderedTicksSlice-C4kerW9b.js";import"./index-B7qSlXhu.js";import"./fillDefinitions-Br0PgZNB.js";import"./CartesianChart-BsVR-XR0.js";import"./chartDataContext-EcUnH2md.js";import"./CategoricalChart-DQhNKaaE.js";import"./useIsDotOffScreen-D2y9NSkS.js";import"./dataEntryStyles-CqDuDljr.js";import"./Label-D07Ib0Ee.js";import"./Text-Dq0qmzea.js";import"./ZIndexLayer-C3b1odwG.js";import"./Layer-Bl7Z3srU.js";import"./ActivePoints-S9N6PuNs.js";import"./Dot-B-LHTQCm.js";import"./types-CoLVgk8-.js";import"./Symbols-CGzzXLe-.js";import"./symbol-BG_ARKpA.js";import"./path-BBMZd4YL.js";import"./activeStyles-CNK976MB.js";import"./useAnimationId-D_fR_hfZ.js";import"./SetGraphicalItem-Clx_uoaH.js";import"./ActiveShapeUtils-Dq4PvioY.js";import"./Curve-Bg839w-O.js";import"./step-AejvJTmA.js";import"./useEffectiveDataKey-gPqQk3nn.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
