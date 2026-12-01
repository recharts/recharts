import{r as p,R as t}from"./iframe-CVP-6tjf.js";import{L as n}from"./LineChart-wXAWMJZ8.js";import{R as s}from"./zIndexSlice-C-FtamHp.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Dzw1Xa2e.js";import{X as d}from"./XAxis-BNE_O94A.js";import{Y as y}from"./YAxis-w_Z4vCl8.js";import{L as u}from"./Legend-B3AFF3Bh.js";import{L as h}from"./Line-CRdoKGLe.js";import{T as g}from"./Tooltip-BmmmfTof.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-7d20l7gF.js";import"./resolveDefaultProps-9H8fo_Vr.js";import"./get-cmkoey9f.js";import"./axisSelectors-DkZeqBTp.js";import"./redux-toolkit.esm-CSznr2Ua.js";import"./index-DmtiJJeX.js";import"./index-Bk2-HCqo.js";import"./polarAxisSelectors-Db-tsPAa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BCBcUY_9.js";import"./index-CuAou5di.js";import"./index-DZQiVcoK.js";import"./renderedTicksSlice-BPtrZhZ0.js";import"./index-WbrQeOGs.js";import"./fillDefinitions-BTkoRvsO.js";import"./CartesianChart-dRmvHJt2.js";import"./chartDataContext-CH-0DVgG.js";import"./CategoricalChart-xNRKppkz.js";import"./CartesianAxis-CAXeKkOm.js";import"./Layer-Bfe63ujy.js";import"./Text-CqwDzQI1.js";import"./ZIndexLayer-BDRsBXxF.js";import"./Label-Cl_sKhZn.js";import"./types-CH2cDhZe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CZcvKRI2.js";import"./symbol-DUsJsR-F.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BWqno8HV.js";import"./uniqBy-CeoXMDsO.js";import"./iteratee-DAQc0dwB.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B-RwqAcD.js";import"./Curve-Dj0WQ3UG.js";import"./step-iah7Gjjl.js";import"./useZoomAwareAnimation-Dwsc4pPC.js";import"./dataEntryStyles-D1P6y-JJ.js";import"./ActivePoints-3GFqFu2l.js";import"./Dot-CAuVt_Em.js";import"./activeStyles-GtDn1h_z.js";import"./useAnimationId-D5Z6cxAZ.js";import"./ErrorBarContext-gnADMTqr.js";import"./SetGraphicalItem-CZc-2uZH.js";import"./ActiveShapeUtils-DdfwM2Sz.js";import"./useEffectiveDataKey-CJwqBpWL.js";import"./Cross-CbqsgE6l.js";import"./Rectangle-C1TBKI55.js";import"./util-Dxo8gN5i.js";import"./Sector-BjuFKWtp.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
