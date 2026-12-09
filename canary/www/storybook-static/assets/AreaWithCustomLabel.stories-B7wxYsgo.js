import{R as r}from"./iframe-QTBnpnD-.js";import{R as c}from"./zIndexSlice-J8dZteWZ.js";import{C as d}from"./ComposedChart-CbVPIQmN.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-99fCV4xL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqPTBhsP.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-hXmM-T6B.js";import"./index-CZJnvayc.js";import"./index-Cz169N7N.js";import"./RechartsWrapper-EfA_r3ZY.js";import"./axisSelectors-BLe7uPz-.js";import"./polarAxisSelectors-Cc1fddMM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cus9SOef.js";import"./index-DO108U9B.js";import"./renderedTicksSlice-qw8_KmfX.js";import"./index-o1YSf-ed.js";import"./fillDefinitions-mLSplzgz.js";import"./CartesianChart-CLWVy31G.js";import"./chartDataContext-CPQTrIoT.js";import"./CategoricalChart-DDPgnD60.js";import"./getRadiusAndStrokeWidthFromDot-BlP0oiFc.js";import"./Layer-Zs4nzhs8.js";import"./dataEntryStyles-7AZ3-qUO.js";import"./Label-CKFxPOUD.js";import"./Text-DJ1qTUyL.js";import"./ZIndexLayer-ixIDrLJx.js";import"./ActivePoints-BHiv3JCb.js";import"./Dot-DUWTjpCB.js";import"./types-BnFewUmA.js";import"./activeStyles-CFD6ip_x.js";import"./useAnimationId-D4LFcsyy.js";import"./Symbols-puAydr8_.js";import"./symbol-D9kME-g2.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CUQRvlSv.js";import"./ActiveShapeUtils-DRoxSitr.js";import"./Curve-CYyb0vHh.js";import"./step-DhyKMUA2.js";import"./useEffectiveDataKey-kM5wa7Ed.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
