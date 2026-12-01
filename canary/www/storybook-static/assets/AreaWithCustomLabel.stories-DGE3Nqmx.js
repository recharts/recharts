import{R as r}from"./iframe-CVP-6tjf.js";import{R as c}from"./zIndexSlice-C-FtamHp.js";import{C as d}from"./ComposedChart-CNb4Zm_c.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DDcAo5vg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./RechartsWrapper-7d20l7gF.js";import"./axisSelectors-DkZeqBTp.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BCBcUY_9.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./getRadiusAndStrokeWidthFromDot-B-RwqAcD.js";import"./Layer-Bfe63ujy.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./Label-Cl_sKhZn.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./ActivePoints-3GFqFu2l.js";import"./Dot-CAuVt_Em.js";import"./types-CH2cDhZe.js";import"./activeStyles-GtDn1h_z.js";import"./useAnimationId-D5Z6cxAZ.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./Curve-Dj0WQ3UG.js";import"./step-iah7Gjjl.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./useEffectiveDataKey-CJwqBpWL.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
