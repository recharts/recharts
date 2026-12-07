import{R as r}from"./iframe-DhLkIINr.js";import{R as c}from"./zIndexSlice-CRW6kUDG.js";import{C as d}from"./ComposedChart-CWjKNkwz.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CEFNyVjr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./axisSelectors-DU5b2af2.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DwIlL0zZ.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./getRadiusAndStrokeWidthFromDot-BUpvZVf1.js";import"./Layer-D3pC06bl.js";import"./dataEntryStyles-DqSCvqWn.js";import"./Label-C7mlgAOB.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./ActivePoints-BAPC2-77.js";import"./Dot-Bn18WJ_K.js";import"./types-W_oE5NIh.js";import"./activeStyles-BO4zexDH.js";import"./useAnimationId-DDNjxJC8.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./Curve-CsabU62J.js";import"./step-dnUrcW3G.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./useEffectiveDataKey-DIblHjOn.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
