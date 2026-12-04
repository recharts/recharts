import{r as p,R as t}from"./iframe-NKnUPUei.js";import{L as n}from"./LineChart-7oPnRiKy.js";import{R as s}from"./zIndexSlice-CFgbRenr.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BY5wqxe0.js";import{X as d}from"./XAxis-DFFXpHoI.js";import{Y as y}from"./YAxis-CRt90hVp.js";import{L as u}from"./Legend-Dr22Jsf0.js";import{L as h}from"./Line-CpjdRNTt.js";import{T as g}from"./Tooltip-CostEkLY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-WeGSjJiF.js";import"./resolveDefaultProps-yG2RjKoG.js";import"./get-cmkoey9f.js";import"./axisSelectors-LxwumFks.js";import"./redux-toolkit.esm-D0ITJJb9.js";import"./index-Not4Abyi.js";import"./index-CEwmploh.js";import"./polarAxisSelectors-CRge828i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DaR7Rb5F.js";import"./index-D_xqp8B4.js";import"./index-SY6KJH1m.js";import"./renderedTicksSlice-E-dgeeDz.js";import"./index-DTp8Topf.js";import"./fillDefinitions-oBmelg2O.js";import"./CartesianChart-NOMh5sqo.js";import"./chartDataContext-BwuLtir5.js";import"./CategoricalChart-BMG1Gq4M.js";import"./CartesianAxis-CqFAjo5M.js";import"./Layer-ByHTmY5Q.js";import"./Text-D_40tThc.js";import"./ZIndexLayer-Dx5WCXAd.js";import"./Label-BGsqUgGl.js";import"./types-DAW8AK5r.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-q9bCfGpr.js";import"./symbol-CzU7xSv4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-iSfAuSky.js";import"./uniqBy-B5Qnk7G3.js";import"./iteratee-nVI-GBhP.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Dr-gv2pD.js";import"./Curve-Sh99PMRJ.js";import"./step-BDo-kAv5.js";import"./useZoomAwareAnimation-Gw5ZNRN4.js";import"./dataEntryStyles-B8NdqU6F.js";import"./ActivePoints-BXyFBEy5.js";import"./Dot-BWhB1Xvb.js";import"./activeStyles-CHRfBdNS.js";import"./useAnimationId-DKBDZfNH.js";import"./ErrorBarContext-D4_J8GdK.js";import"./SetGraphicalItem-hmfhjggS.js";import"./ActiveShapeUtils-DUSqC2Kv.js";import"./useEffectiveDataKey-C_nRlWvt.js";import"./Cross-TUJeVkyo.js";import"./Rectangle-Cg6Htle1.js";import"./util-Dxo8gN5i.js";import"./Sector-B84X1LZ4.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
