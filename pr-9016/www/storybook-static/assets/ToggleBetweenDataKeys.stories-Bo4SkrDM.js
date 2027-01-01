import{r as p,R as t}from"./iframe-DEAd6Wo0.js";import{L as n}from"./LineChart-DIZ8CRi8.js";import{R as s}from"./zIndexSlice-iGnUsY3n.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CaupWUFE.js";import{X as d}from"./XAxis-CfYq8CYP.js";import{Y as y}from"./YAxis-DvTqNpF4.js";import{L as u}from"./Legend-a5BI5DTk.js";import{L as h}from"./Line-CZ1h6_xD.js";import{T as g}from"./Tooltip-DW-fLzfd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BoWrl-ut.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B9WyKUgc.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./viewport-Qmz63llJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./getTicks-DRFDsWgw.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./Layer-B5HAtNGw.js";import"./Label-BRfSwrcN.js";import"./types-DBkjAx3w.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BIHNAQFL.js";import"./symbol-CSW7pokn.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-yhL_7-5h.js";import"./step-DHeIydRo.js";import"./useAnimationId-BZbYyIi0.js";import"./dataEntryStyles-DfEIztSn.js";import"./ActivePoints-C5grOXfx.js";import"./Dot-DKes4o0Y.js";import"./activeStyles-DObGsjaI.js";import"./ErrorBarContext-DNblaVd1.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./useIsDotOffScreen-Dh0-wa5F.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./Cross-D7nYeFtl.js";import"./Rectangle-DcJ-MexE.js";import"./util-Dxo8gN5i.js";import"./Sector-DAftiha1.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
