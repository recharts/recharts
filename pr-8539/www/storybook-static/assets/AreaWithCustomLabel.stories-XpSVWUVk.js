import{R as r}from"./iframe-B4WfrjV5.js";import{R as c}from"./zIndexSlice-CWe5rCWv.js";import{C as d}from"./ComposedChart-SprGm_O2.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-B5BudLwb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CJmHMrgT.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHsH327o.js";import"./index-UNjRWFBI.js";import"./index-C9vhLp4N.js";import"./RechartsWrapper-CtpdI4G4.js";import"./axisSelectors-cvDb3B3g.js";import"./polarAxisSelectors-zvW0-rq8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3Vg8AqYe.js";import"./index-B039vTyP.js";import"./renderedTicksSlice-Ci86WYqC.js";import"./index-D8qeFt8k.js";import"./fillDefinitions-BvevSOv6.js";import"./CartesianChart-C3ss0-gY.js";import"./chartDataContext-DNGGLmMS.js";import"./CategoricalChart-qbeU0GlY.js";import"./getRadiusAndStrokeWidthFromDot-B-105mTz.js";import"./Layer-3wc27d0N.js";import"./dataEntryStyles-D_YNvkPY.js";import"./Label-5usoDu6Z.js";import"./Text-Dag8ZN0S.js";import"./ZIndexLayer-BwgFtwUe.js";import"./ActivePoints-C0PdZ3il.js";import"./Dot-yBVvuEgF.js";import"./types-BwUXfe61.js";import"./activeStyles-5nq0w7MA.js";import"./useAnimationId-DbiIv3sy.js";import"./Symbols-CqZMlCzu.js";import"./symbol-BdRSspEG.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BAtMz9q-.js";import"./ActiveShapeUtils-C1GWpz8f.js";import"./Curve-CseR_iao.js";import"./step-BbZ6MB0o.js";import"./useEffectiveDataKey-CcTJwG_X.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
