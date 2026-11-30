import{R as r}from"./iframe-Bk2FBlBy.js";import{R as c}from"./zIndexSlice-tCGZcXQA.js";import{C as d}from"./ComposedChart-BU6isc7_.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Do6SPRXh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFh6EgsU.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DAEps62D.js";import"./index-Brn0fDV-.js";import"./index-Dl6OZ8wd.js";import"./RechartsWrapper-DQKq1xY_.js";import"./axisSelectors-DBBdI7-R.js";import"./polarAxisSelectors-GfAITIDl.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-vbCcIHW7.js";import"./index-DC5iq4Ck.js";import"./index-Dhu7JZ85.js";import"./renderedTicksSlice-C71eb6yW.js";import"./index-BoS9pkYc.js";import"./fillDefinitions-BIvmW3H-.js";import"./CartesianChart-B7YMzi3b.js";import"./chartDataContext-B2uQtcqR.js";import"./CategoricalChart-D1qGgNKu.js";import"./getRadiusAndStrokeWidthFromDot-DUpnWkkr.js";import"./Layer-ENrpujxh.js";import"./dataEntryStyles-BtlvDkz2.js";import"./Label-DfN9jVPU.js";import"./Text-CvXm66kV.js";import"./ZIndexLayer-wWIZ3VAd.js";import"./ActivePoints-AMOp_uLg.js";import"./Dot-C1VC8vBE.js";import"./types-D1nXLJSd.js";import"./activeStyles-DZGUfmOO.js";import"./useAnimationId-C3bFKbx1.js";import"./Symbols-CxWsvbir.js";import"./symbol-D9wHgR8M.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DBfhrUx9.js";import"./ActiveShapeUtils-BTzHk83r.js";import"./Curve-BzoFAxw2.js";import"./step-DfX3Ea8K.js";import"./useEffectiveDataKey-B6FamOhR.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
