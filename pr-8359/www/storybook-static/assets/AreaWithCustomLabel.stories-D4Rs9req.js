import{R as r}from"./iframe-BYw1vQXE.js";import{R as c}from"./zIndexSlice-BiuY3UCH.js";import{C as d}from"./ComposedChart-CKipoRNP.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BX21Zf-Q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./RechartsWrapper-CBQAwB35.js";import"./axisSelectors-YWnrHoUe.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CwzVd2il.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Layer-CYxANzaP.js";import"./dataEntryStyles-CuFbejt8.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./types--0kwafPt.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./useEffectiveDataKey-peqDNkXf.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
