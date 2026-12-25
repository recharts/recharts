import{r as p,R as t}from"./iframe-CyXca7uZ.js";import{L as m}from"./LineChart-8n5kxgye.js";import{R as s}from"./zIndexSlice-cBNp_1Al.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D8n4a-9p.js";import{X as d}from"./XAxis-Bp0dZpyz.js";import{Y as y}from"./YAxis-C9NwZBhp.js";import{L as u}from"./Legend-Ddi5E432.js";import{L as h}from"./Line-DWHu3I4m.js";import{T as g}from"./Tooltip-BsdqXS0G.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DWaKDzz1.js";import"./resolveDefaultProps-oLZPiW0R.js";import"./get-DkFe6FfX.js";import"./axisSelectors-ZYxGY_UC.js";import"./redux-toolkit.esm-DHSXzuIJ.js";import"./index-DDW9Caoa.js";import"./index-1pt2_A0w.js";import"./polarAxisSelectors-dBEbGTcU.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B7qC11tx.js";import"./index--RuheH4G.js";import"./renderedTicksSlice-BKpumRIA.js";import"./index-BN9vrIg3.js";import"./fillDefinitions-CeSRIWKA.js";import"./CartesianChart-CMSSiAQ5.js";import"./chartDataContext-zjdnhRJX.js";import"./CategoricalChart-Bh_Ie5Da.js";import"./CartesianAxis-C8TxjAoV.js";import"./tags-1ets24TJ.js";import"./Layer-DvQ9Ianf.js";import"./Text-G_1DxcV9.js";import"./ZIndexLayer-Bg3iQjMB.js";import"./Label-DPDfbe_w.js";import"./types-hWD8Lya1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-B6hJzkZp.js";import"./symbol-CfSL_ueN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CQg2oLWp.js";import"./step-Co_krgXv.js";import"./useAnimationId-DaIufYW7.js";import"./dataEntryStyles-CXgABA36.js";import"./ActivePoints-CV4njewT.js";import"./Dot-BzJc6zKJ.js";import"./activeStyles-OBIkZwuM.js";import"./ErrorBarContext-Djnm78PX.js";import"./SetGraphicalItem-ChpZiN84.js";import"./useIsDotOffScreen-BkTvTDIC.js";import"./ActiveShapeUtils-CndXeXQ-.js";import"./useEffectiveDataKey-Bu4lYF27.js";import"./Cross-CG2boB2a.js";import"./Rectangle-C5cWcVAY.js";import"./util-Dxo8gN5i.js";import"./Sector-8PuxcGKc.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};
