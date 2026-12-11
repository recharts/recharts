import{R as r}from"./iframe-D8-NoLfA.js";import{R as c}from"./zIndexSlice-D4UYHgTK.js";import{C as d}from"./ComposedChart-CFBD4ikw.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-vIK85Sa_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPQNM_lT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Bh6FWz6K.js";import"./index-CKP0M0WH.js";import"./index-BMEe_Jbl.js";import"./RechartsWrapper-t6vWDGyW.js";import"./axisSelectors-v64iLs1f.js";import"./polarAxisSelectors-Bz-ZjeEH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSH26sAu.js";import"./index-Dd1ew0UR.js";import"./renderedTicksSlice-DykF-zBD.js";import"./index-JGaH97ss.js";import"./fillDefinitions-EJ1t1JN2.js";import"./CartesianChart-BmbO6eiD.js";import"./chartDataContext-TZ7X9j7T.js";import"./CategoricalChart-D_EBsSjI.js";import"./getRadiusAndStrokeWidthFromDot-C3x3a5Zw.js";import"./Layer-DlLwf0vl.js";import"./dataEntryStyles-D7gcyEx8.js";import"./Label-GSNzgST3.js";import"./Text-Bot-ypy3.js";import"./ZIndexLayer-C2cgjmhu.js";import"./ActivePoints-LivapC9j.js";import"./Dot-DWR36qY_.js";import"./types-DdtgXTNE.js";import"./activeStyles-BymAE98Y.js";import"./useAnimationId-Cs7BJOBV.js";import"./Symbols-T84HC9R2.js";import"./symbol-CIj8Ws36.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BaBdCUUX.js";import"./ActiveShapeUtils-Bgzg-bZl.js";import"./Curve-I3DfLCQs.js";import"./step-CCgac1TN.js";import"./useEffectiveDataKey-pBdSpckq.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
