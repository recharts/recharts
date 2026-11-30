import{r as p,R as t}from"./iframe-DoROXIXx.js";import{L as n}from"./LineChart-BDY9wYh8.js";import{R as s}from"./zIndexSlice-BP_gxJOx.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BH08lrrr.js";import{X as d}from"./XAxis-CdVdpEdL.js";import{Y as y}from"./YAxis-q-kZjCBf.js";import{L as u}from"./Legend-B9JBRF2W.js";import{L as h}from"./Line-D7R0-x_E.js";import{T as g}from"./Tooltip--JWwNwyo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BwwzyfEx.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./axisSelectors-DkbeLPdZ.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DKJpozv3.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./Label-CldlRwo7.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dxdex00k.js";import"./uniqBy-BxGvyvC9.js";import"./iteratee-CYQSpZTN.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-3xDmy8Wt.js";import"./Curve-BmPPgmZp.js";import"./step-C8eXdG5O.js";import"./dataEntryStyles-9w3HkX6f.js";import"./ActivePoints-JTT_Za08.js";import"./Dot-DsSTHLGr.js";import"./activeStyles-CaTZrFFz.js";import"./useAnimationId-Bp_z6wRU.js";import"./ErrorBarContext-BHckWg0Y.js";import"./SetGraphicalItem-tyRUubND.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./Cross-C41xvhD6.js";import"./Rectangle-Dtx1fVcW.js";import"./util-Dxo8gN5i.js";import"./Sector-BfpoMdBw.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
