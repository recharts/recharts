import{r as p,R as t}from"./iframe-5CoN8A34.js";import{L as n}from"./LineChart-Z3HbsHcQ.js";import{R as s}from"./zIndexSlice-rAdcHiXy.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DU6x5Be_.js";import{X as d}from"./XAxis-BudfKtPl.js";import{Y as y}from"./YAxis-aead4dyC.js";import{L as u}from"./Legend-Bgw3h8Kr.js";import{L as h}from"./Line-CugrqRlK.js";import{T as g}from"./Tooltip-BL_RUGRT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BAQvzEdd.js";import"./resolveDefaultProps-C0y73tnd.js";import"./get-cmkoey9f.js";import"./axisSelectors-BxI3sw4y.js";import"./redux-toolkit.esm-BtUOW4NH.js";import"./index-DukwBf-s.js";import"./index-DzN_XNZe.js";import"./polarAxisSelectors-Cb5PEeel.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B1hs_Le1.js";import"./index-D-7DRTLf.js";import"./index-CgRZEucr.js";import"./renderedTicksSlice-CJ2qgymk.js";import"./index-BkoLQ9_P.js";import"./fillDefinitions-B2xdz4bg.js";import"./CartesianChart-DSmaJO_l.js";import"./chartDataContext-BcnBDOtI.js";import"./CategoricalChart-DLUXYpbz.js";import"./CartesianAxis-P5gm4UvD.js";import"./Layer--Lr1n-hx.js";import"./Text-BkC2FEgC.js";import"./ZIndexLayer-CVBH85w6.js";import"./Label-C-ePgcmA.js";import"./types-ZCxtx5ku.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CMCRqiKn.js";import"./symbol-DGJQwelU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-qzAC2jbB.js";import"./uniqBy-CImn2pm_.js";import"./iteratee-DGkUoK1t.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dvb05fL4.js";import"./Curve-CVZykCVC.js";import"./step-fZ5h_7Ya.js";import"./useZoomAwareAnimation-D7Jg0NsN.js";import"./dataEntryStyles-BTNpqF_l.js";import"./ActivePoints-Dpfz-Yuk.js";import"./Dot-DctCJqCV.js";import"./activeStyles-DSZjOCM9.js";import"./useAnimationId-yxg56R3S.js";import"./ErrorBarContext-CViPpTu7.js";import"./SetGraphicalItem-BNrYI6Vu.js";import"./ActiveShapeUtils-DxUii0Qr.js";import"./useEffectiveDataKey-Dj_Fpi46.js";import"./Cross-um9z-6w1.js";import"./Rectangle-DHGamDx7.js";import"./util-Dxo8gN5i.js";import"./Sector-CCaR3f9n.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
