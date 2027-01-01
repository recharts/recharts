import{R as r}from"./iframe-DEAd6Wo0.js";import{R as c}from"./zIndexSlice-iGnUsY3n.js";import{C as d}from"./ComposedChart-DnQcXeHu.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CZfpZKQ7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./RechartsWrapper-BoWrl-ut.js";import"./axisSelectors-B9WyKUgc.js";import"./viewport-Qmz63llJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./once-Cymp7K-m.js";import"./Layer-B5HAtNGw.js";import"./dataEntryStyles-DfEIztSn.js";import"./Label-BRfSwrcN.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./ActivePoints-C5grOXfx.js";import"./Dot-DKes4o0Y.js";import"./types-DBkjAx3w.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./path-BBMZd4YL.js";import"./activeStyles-DObGsjaI.js";import"./useAnimationId-BZbYyIi0.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./useIsDotOffScreen-Dh0-wa5F.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./Curve-yhL_7-5h.js";import"./step-DHeIydRo.js";import"./useEffectiveDataKey-2wuWXZNd.js";const pt={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},st=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,st as __namedExportsOrder,pt as default};
