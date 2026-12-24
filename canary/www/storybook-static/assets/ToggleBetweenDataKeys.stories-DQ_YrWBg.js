import{r as p,R as t}from"./iframe-DiYKDWsa.js";import{L as m}from"./LineChart-IEjmIxF1.js";import{R as s}from"./zIndexSlice-CPNsF5uL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BP5zCc1x.js";import{X as d}from"./XAxis-Bzu6Ttp6.js";import{Y as y}from"./YAxis-CWWnMgL9.js";import{L as u}from"./Legend-DXeq51O6.js";import{L as h}from"./Line-DqsupVpS.js";import{T as g}from"./Tooltip-ja6fzKQE.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Hxcm92As.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CGH60tX3.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./Layer-BUoLrl7M.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./Label-Ba7k4_NQ.js";import"./types-BiZ7AU0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Curve-Dz8vUehM.js";import"./step-BoIpFJzU.js";import"./useAnimationId-CwT-r0dI.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./activeStyles-CI1XEyuv.js";import"./ErrorBarContext-C33fL2Gb.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./useEffectiveDataKey-BRgcldWM.js";import"./Cross-ByBi95Wf.js";import"./Rectangle-DWgeBfac.js";import"./util-Dxo8gN5i.js";import"./Sector-D-IWC2UK.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
