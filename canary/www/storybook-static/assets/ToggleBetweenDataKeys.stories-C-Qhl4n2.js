import{r as p,R as t}from"./iframe-ClyQm9Hu.js";import{L as n}from"./LineChart-B9wHFoOx.js";import{R as s}from"./zIndexSlice-DfMt2igK.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CJk052AQ.js";import{X as d}from"./XAxis-CcNUqOS1.js";import{Y as y}from"./YAxis-PLDxn9zD.js";import{L as u}from"./Legend-CRECyDwl.js";import{L as h}from"./Line-CiEaHWwI.js";import{T as g}from"./Tooltip-BJD_PJop.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CVhhxEIN.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C0NxymxZ.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./getTicks-BJ3-elpJ.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./Layer-D7GVbr9D.js";import"./Label-D7MPh_ik.js";import"./types-ByTpv0Jb.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-ByziDCal.js";import"./step-ZotAKcbz.js";import"./useAnimationId-DaUvde8G.js";import"./dataEntryStyles-DUUF-nm_.js";import"./ActivePoints-C4njEWkr.js";import"./Dot-yIDEaPPc.js";import"./activeStyles-9-E35Z25.js";import"./ErrorBarContext-AJCq8Esr.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./useIsDotOffScreen-DpsdSj2f.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./useEffectiveDataKey-Dz00ls3k.js";import"./Cross-DW-weHD6.js";import"./Rectangle-BIsYiJyF.js";import"./util-Dxo8gN5i.js";import"./Sector-ChktJzy8.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
