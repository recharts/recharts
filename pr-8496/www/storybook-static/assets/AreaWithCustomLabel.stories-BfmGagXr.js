import{R as r}from"./iframe-CN1AN5LN.js";import{R as c}from"./zIndexSlice-u05u7zAi.js";import{C as d}from"./ComposedChart-QYUkvKVr.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BkNGeUZX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ch6fsWyB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-_krlryYS.js";import"./index-BFxi70_K.js";import"./index-ChjBmVAs.js";import"./RechartsWrapper-caiRhx8t.js";import"./axisSelectors-DFZHyQN7.js";import"./polarAxisSelectors-COjKdOB9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bz2NuVzq.js";import"./index-Bsl33Ncu.js";import"./index-Bj72rJ_c.js";import"./renderedTicksSlice-DMvQ_UGh.js";import"./index-P2TJPk7Q.js";import"./fillDefinitions-DFshyZ7S.js";import"./CartesianChart-BObbz6e9.js";import"./chartDataContext-CpduDtRM.js";import"./CategoricalChart-DC0axVxv.js";import"./getRadiusAndStrokeWidthFromDot-BdizvSjK.js";import"./Layer-1pa3JOrD.js";import"./dataEntryStyles-B8XGJmY0.js";import"./Label-CC56Cfht.js";import"./Text-Cd0WE1dY.js";import"./ZIndexLayer-XpVD8vUr.js";import"./ActivePoints-wgwxYNpa.js";import"./Dot-LQhQZO0W.js";import"./types-BfiIc7IO.js";import"./activeStyles-BEuBhzNv.js";import"./useAnimationId-DxH4j14V.js";import"./Symbols-ej7CR3Yu.js";import"./symbol-Cd5H_P5H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DGfsJQNT.js";import"./ActiveShapeUtils-B6RjXd91.js";import"./Curve-Bh5SvVJ_.js";import"./step-i3WELPvP.js";import"./useZoomAwareAnimation-lyJfk_DZ.js";import"./useEffectiveDataKey-BFlRa3ST.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
