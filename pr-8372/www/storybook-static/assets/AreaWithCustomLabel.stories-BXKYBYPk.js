import{R as r}from"./iframe-BX2ZD4mp.js";import{R as c}from"./zIndexSlice-BN_gi9xu.js";import{C as d}from"./ComposedChart-LV9K_67P.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BsRulrWO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Ckl2gF3b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C9HE3hkZ.js";import"./index-C47SkiGv.js";import"./index-hYho0v__.js";import"./RechartsWrapper-CMQCIS6y.js";import"./axisSelectors-CsQZrfvO.js";import"./polarAxisSelectors-B5kAouOf.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D-s8eyQz.js";import"./index-IPKqMXHS.js";import"./index-BMcMwIld.js";import"./renderedTicksSlice-DBQCfy28.js";import"./index-OagmzZf1.js";import"./fillDefinitions-ohKfjuOk.js";import"./CartesianChart-DveLmlw2.js";import"./chartDataContext-hFWYaYXT.js";import"./CategoricalChart-Bpvhs88v.js";import"./getRadiusAndStrokeWidthFromDot-CmNqd63L.js";import"./Layer-DxbfBdLE.js";import"./dataEntryStyles-DN-Vy3P0.js";import"./Label-BWPuvbdi.js";import"./Text-CkBQQ9Kt.js";import"./ZIndexLayer-bYmQLB8R.js";import"./ActivePoints-ByUxeMjM.js";import"./Dot-D_rfGgo4.js";import"./types-l7yq1VH0.js";import"./activeStyles-DC-ctnWv.js";import"./useAnimationId-DO_e1tEN.js";import"./Symbols-DDMwFGVT.js";import"./symbol-CVo0cdSP.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-7po3ahPB.js";import"./ActiveShapeUtils-j8mKaFGe.js";import"./Curve-DH8ZhUR-.js";import"./step-Dmrw4-MQ.js";import"./useZoomAwareAnimation-DwbjZ91O.js";import"./useEffectiveDataKey-c90hFtLc.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
