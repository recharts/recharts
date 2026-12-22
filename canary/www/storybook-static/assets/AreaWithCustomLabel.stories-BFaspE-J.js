import{R as r}from"./iframe-DCVTFYX_.js";import{R as c}from"./zIndexSlice-BGW7ELz4.js";import{C as d}from"./ComposedChart-BW9Nz9rN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BFP9O8hw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4YZDvsh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-GaI_7wGt.js";import"./index-CydQ8SA1.js";import"./index-DDM0-uz0.js";import"./RechartsWrapper-DKWj7cOh.js";import"./axisSelectors-DQdNc5Ep.js";import"./polarAxisSelectors-DHy8mAKM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5MxPDZI.js";import"./index-IM1f3JEB.js";import"./renderedTicksSlice-CtoriLfj.js";import"./index-CFPSPo6u.js";import"./fillDefinitions-D6ib6rmC.js";import"./CartesianChart-RtP0XheY.js";import"./chartDataContext-zOl_1KDK.js";import"./CategoricalChart-GGy14c_q.js";import"./useIsDotOffScreen-tw1hn-rH.js";import"./dataEntryStyles-T_ECBS90.js";import"./Label-DycR5tST.js";import"./Text-DU35r4FW.js";import"./ZIndexLayer-Cwvl0H9i.js";import"./Layer-Cq90MSfn.js";import"./ActivePoints-CsIqMRXe.js";import"./Dot-DIgE5-7w.js";import"./types-ftZUL_0K.js";import"./Symbols-DI6aMleZ.js";import"./symbol-JfJ10Ek7.js";import"./path-BBMZd4YL.js";import"./activeStyles-M_G675d7.js";import"./useAnimationId-CWHETSvI.js";import"./SetGraphicalItem-CRWy_iHk.js";import"./ActiveShapeUtils-DQLLwCB9.js";import"./Curve-CfY04pZ3.js";import"./step-DzdGxhCs.js";import"./useEffectiveDataKey-arRSMm60.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
