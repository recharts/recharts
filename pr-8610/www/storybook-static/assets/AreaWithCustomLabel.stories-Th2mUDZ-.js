import{R as r}from"./iframe-BQKUQBRr.js";import{R as c}from"./zIndexSlice-cgrxxEE0.js";import{C as d}from"./ComposedChart-CXr8rJ8c.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C2zc6Uph.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DnGLZXk8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dhl7-g4R.js";import"./index-D-AWhft_.js";import"./index-D0tiVMZS.js";import"./RechartsWrapper-CLL0bacI.js";import"./axisSelectors-Cs0RZMpP.js";import"./polarAxisSelectors-CdhMHOgg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DTvAmmd9.js";import"./index-DxEYA_dZ.js";import"./renderedTicksSlice-Dw7HEx0w.js";import"./index-CGOnF6t6.js";import"./fillDefinitions-BLuGGfHc.js";import"./CartesianChart-BL2-bj8Z.js";import"./chartDataContext-BPrQEp6M.js";import"./CategoricalChart-qSsJZGDs.js";import"./getRadiusAndStrokeWidthFromDot-BZGobZ4f.js";import"./Layer-7eIAYeNB.js";import"./dataEntryStyles-wY4UcvXh.js";import"./Label-9xj3NMQq.js";import"./Text-D0qaqy31.js";import"./ZIndexLayer-BVFRCDop.js";import"./ActivePoints-DOkltuuW.js";import"./Dot-CDYRYjJG.js";import"./types-PmyWxycK.js";import"./activeStyles-BKT1e8hi.js";import"./useAnimationId-Y4BAcTu2.js";import"./Symbols-BW1POkEF.js";import"./symbol-N0nbrJGg.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CCk5tv3-.js";import"./ActiveShapeUtils-BYrUODOI.js";import"./Curve-CdkFaOey.js";import"./step-B0SOC6W9.js";import"./useEffectiveDataKey-DLEX0Y9K.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
