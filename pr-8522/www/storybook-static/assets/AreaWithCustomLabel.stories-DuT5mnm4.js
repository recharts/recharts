import{R as r}from"./iframe-_619MQoL.js";import{R as c}from"./zIndexSlice-0Wgro5qm.js";import{C as d}from"./ComposedChart-Bmt51NRJ.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BWBNACys.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-d_X6_hOS.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-C0COx4mJ.js";import"./index-CRr2AWtG.js";import"./index-DgKbgq-F.js";import"./RechartsWrapper-Czj-l0AI.js";import"./axisSelectors-T_MXp4xV.js";import"./polarAxisSelectors-B4N0xF4m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DIPt0DqW.js";import"./index-Iy36wSVR.js";import"./renderedTicksSlice-CegbXE81.js";import"./index-Dfy78OoQ.js";import"./fillDefinitions-B74qvHkU.js";import"./CartesianChart-uqYxk8Pd.js";import"./chartDataContext-D-stDyLw.js";import"./CategoricalChart-COzx3kDq.js";import"./getRadiusAndStrokeWidthFromDot-BOpZo2ZK.js";import"./Layer-Bc6a_8zS.js";import"./dataEntryStyles-BEXId1m3.js";import"./Label-DTsnTEZW.js";import"./Text-YG_kA-y7.js";import"./ZIndexLayer-Vo5Vbenn.js";import"./ActivePoints-B6yR98F2.js";import"./Dot-CKFDT33f.js";import"./types-CbiWO33b.js";import"./activeStyles-f1P4Co38.js";import"./useAnimationId-dODg-PgW.js";import"./Symbols-D4nr887C.js";import"./symbol-C9Ml5zjg.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-wFzLArLf.js";import"./ActiveShapeUtils-3dmcFZ10.js";import"./Curve-DPEHt6iV.js";import"./step-B6l83ptZ.js";import"./useZoomAwareAnimation-DJ0-TxPX.js";import"./useEffectiveDataKey-lK0_sfzh.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
