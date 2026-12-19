import{R as r}from"./iframe-Dny54qar.js";import{R as c}from"./zIndexSlice-CKwOp7a8.js";import{C as d}from"./ComposedChart-CgZAynu0.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Do437hK9.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./RechartsWrapper-C8nIHdEM.js";import"./axisSelectors-BEjWoCu7.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./useIsDotOffScreen-D4diwwJi.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Label-BT3IJ1HC.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Layer-D1PxC9tQ.js";import"./ActivePoints-Cbsfe29X.js";import"./Dot-BGVuJxer.js";import"./types-DdLpoW3_.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./path-BBMZd4YL.js";import"./activeStyles-A5B8H3Fj.js";import"./useAnimationId-Dl_ucOQh.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./Curve-C1viyaRE.js";import"./step-D8z678gm.js";import"./useEffectiveDataKey-B9ThkuSK.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
