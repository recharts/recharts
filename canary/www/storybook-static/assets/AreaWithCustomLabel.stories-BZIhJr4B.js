import{R as r}from"./iframe-CWjVr7l_.js";import{R as c}from"./zIndexSlice-LUCFNnCC.js";import{C as d}from"./ComposedChart-B-m8Gamd.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C7xuS9sF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgJGGReE.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C70gdhA1.js";import"./index-CpH99_Gg.js";import"./index-fE5nEKXr.js";import"./RechartsWrapper-vGNaY4Hp.js";import"./axisSelectors-DUEtrX9Q.js";import"./polarAxisSelectors-7mJ5z8zk.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DmwdfZc5.js";import"./index-3SCA_rO6.js";import"./renderedTicksSlice-C2AAv-yn.js";import"./index-DWDk6xIB.js";import"./fillDefinitions-DnDJUVZY.js";import"./CartesianChart-BRFxclVy.js";import"./chartDataContext-CqJ3cnH6.js";import"./CategoricalChart-Bo-PX7e6.js";import"./useIsDotOffScreen-DH7urLEB.js";import"./dataEntryStyles-DTlpnaDM.js";import"./Label-DpLIr8P3.js";import"./Text-HBgwxXhs.js";import"./ZIndexLayer-DHBlbpOr.js";import"./Layer-BoITS_QW.js";import"./ActivePoints-C6saoBqA.js";import"./Dot-Duwp9Qcj.js";import"./types-SneHRM8y.js";import"./Symbols-DGrGF2s2.js";import"./symbol-Bufh0qwT.js";import"./path-BBMZd4YL.js";import"./activeStyles-DcW322SJ.js";import"./useAnimationId-D2AlrX-O.js";import"./SetGraphicalItem-CTy48YJ3.js";import"./ActiveShapeUtils-CK5zJ2OX.js";import"./Curve-B5e8-bVQ.js";import"./step-BdR8RYWn.js";import"./useEffectiveDataKey-DDQg_H61.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
