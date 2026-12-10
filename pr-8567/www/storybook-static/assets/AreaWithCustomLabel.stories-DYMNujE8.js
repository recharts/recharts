import{R as r}from"./iframe-oNmM-53W.js";import{R as c}from"./zIndexSlice-CkBSb8D6.js";import{C as d}from"./ComposedChart-BlAvKu1m.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DBhfWvcU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CdOEG0B8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DTdDgsXo.js";import"./index-DWVT5TUk.js";import"./index-Bbn-fQIE.js";import"./RechartsWrapper-CtpKzvWd.js";import"./axisSelectors-DdmP9FAk.js";import"./polarAxisSelectors-COT5qunJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-JOyJnM2M.js";import"./index-AB-WhSIk.js";import"./renderedTicksSlice-CJCtjk0y.js";import"./index-D9euYToe.js";import"./fillDefinitions-BOjeUXRf.js";import"./CartesianChart-B7espF8B.js";import"./chartDataContext-Cb_EyGaI.js";import"./CategoricalChart-DyxC2e_O.js";import"./getRadiusAndStrokeWidthFromDot-BA6g2EF3.js";import"./Layer-Cvu2YcsP.js";import"./dataEntryStyles-D0Kby7Bt.js";import"./Label-AmC0xs2v.js";import"./Text-o_6iJ_6E.js";import"./ZIndexLayer-FFywd3yM.js";import"./ActivePoints-C96JVGjF.js";import"./Dot-B9owlaOM.js";import"./types-BZh8jxlK.js";import"./activeStyles-dnqImqsE.js";import"./useAnimationId-CqITdkeR.js";import"./Symbols-BqCPxzZC.js";import"./symbol-DAul6ecX.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CyNXu8YZ.js";import"./ActiveShapeUtils-CwVgL7fW.js";import"./Curve-DhS3xSQF.js";import"./step-DN44I0NL.js";import"./useEffectiveDataKey-Bw-1fs6Q.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
