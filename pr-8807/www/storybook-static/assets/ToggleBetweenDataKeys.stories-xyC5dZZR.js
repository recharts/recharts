import{r as p,R as t}from"./iframe-DDnBJdyt.js";import{L as m}from"./LineChart-Yx6KdKvb.js";import{R as s}from"./zIndexSlice-BZafZpXO.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BCHWCDHY.js";import{X as d}from"./XAxis-B_7tPDxR.js";import{Y as y}from"./YAxis-CigkocWU.js";import{L as u}from"./Legend-C5Wwmw1_.js";import{L as h}from"./Line-NTidIhNs.js";import{T as g}from"./Tooltip-yekM6Pvv.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CD4HEhsw.js";import"./resolveDefaultProps-Db3tlTJ7.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B913dJTT.js";import"./redux-toolkit.esm-Cmq3eQcD.js";import"./index-DDeHtpXL.js";import"./index-C4SwMi78.js";import"./polarAxisSelectors-E5k9Tjjd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D5AeoFKi.js";import"./index-i_9K6O37.js";import"./renderedTicksSlice-B8M8u-2J.js";import"./index-D8HuYC4Z.js";import"./fillDefinitions-C8--sTLV.js";import"./CartesianChart-BeIs-PiH.js";import"./chartDataContext-B1Lz6mnZ.js";import"./CategoricalChart-DIiZQpWY.js";import"./CartesianAxis-YnbFD78E.js";import"./tags-1ets24TJ.js";import"./Layer-DjeBJfUH.js";import"./Text-zIzAReTy.js";import"./ZIndexLayer-BAsnRyH1.js";import"./Label-kZlu69Pg.js";import"./types-Dti_dhAI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D_--MT1G.js";import"./symbol-tAB85LL4.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-B4N2cm69.js";import"./step-CLq9zs3l.js";import"./useAnimationId-YR0IGV1q.js";import"./dataEntryStyles-D-_hT1Xz.js";import"./ActivePoints-CHO-UNRm.js";import"./Dot-BO4iDfP8.js";import"./activeStyles-CGSV1-_s.js";import"./ErrorBarContext-D-XQJj9A.js";import"./SetGraphicalItem-95iwNE9T.js";import"./useIsDotOffScreen-DCrWBP34.js";import"./ActiveShapeUtils-CDIG-M-7.js";import"./useEffectiveDataKey-CgW-z5IC.js";import"./Cross-CQDj7A4_.js";import"./Rectangle-CBuf10sL.js";import"./util-Dxo8gN5i.js";import"./Sector-D2ALhBiw.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
