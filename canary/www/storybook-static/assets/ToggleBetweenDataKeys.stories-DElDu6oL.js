import{r as p,R as t}from"./iframe-BVdCKZku.js";import{L as n}from"./LineChart-D3s-7cPg.js";import{R as s}from"./zIndexSlice-CO_nUGIK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B9GMI0p2.js";import{X as d}from"./XAxis-BQYu94fT.js";import{Y as y}from"./YAxis-C7kcKkvu.js";import{L as u}from"./Legend-CEVGHS9P.js";import{L as h}from"./Line-Bhuf6k5K.js";import{T as g}from"./Tooltip-CK-hbIPD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUovC0-P.js";import"./resolveDefaultProps-DfkkG09j.js";import"./get-cmkoey9f.js";import"./axisSelectors-Z4cUWYO0.js";import"./redux-toolkit.esm-Bb6Ef8LR.js";import"./index-DYdmZDxk.js";import"./index-yKtNWIn0.js";import"./polarAxisSelectors-BUFR-vLK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqgpFQsL.js";import"./index-Crdy0MWb.js";import"./index-DKIp_5IQ.js";import"./renderedTicksSlice-DiBQlYUc.js";import"./index-D_uLUPvZ.js";import"./fillDefinitions-Dx6wMrnC.js";import"./CartesianChart-DmCkMRy0.js";import"./chartDataContext-Bd8LXhAI.js";import"./CategoricalChart-BESKUr_9.js";import"./CartesianAxis-OccumB9-.js";import"./Layer-DHDG8iMv.js";import"./Text-BiT9ta0t.js";import"./ZIndexLayer-BZxW5GlQ.js";import"./Label-8YutG7Ne.js";import"./types-DuXLGCKG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-B4DK3xWc.js";import"./symbol-DYkFeodC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B8eSWIhI.js";import"./uniqBy-WvJ8tWQK.js";import"./iteratee-Dz2VyGVo.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-B8gow6a8.js";import"./Curve-CooBaIS8.js";import"./step-jyEXphYK.js";import"./useZoomAwareAnimation-DF9RBbWp.js";import"./dataEntryStyles-CSLewjLV.js";import"./ActivePoints-D4HYifTh.js";import"./Dot-CPVm8YRx.js";import"./activeStyles-BRIpv1V1.js";import"./useAnimationId-BpQP448V.js";import"./ErrorBarContext-C-stj6gC.js";import"./SetGraphicalItem-BnfWv_oH.js";import"./ActiveShapeUtils-BQSjjBpt.js";import"./useEffectiveDataKey-CEZsmprs.js";import"./Cross-BSWluddt.js";import"./Rectangle-C_o80Hd2.js";import"./util-Dxo8gN5i.js";import"./Sector-CuSFufMQ.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
