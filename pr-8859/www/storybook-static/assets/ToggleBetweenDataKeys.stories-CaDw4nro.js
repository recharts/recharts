import{r as p,R as t}from"./iframe-ByZRKe2t.js";import{L as n}from"./LineChart-sdNxVaG1.js";import{R as s}from"./zIndexSlice-BI763qeY.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-Iqps31CE.js";import{X as d}from"./XAxis-ia2Vx7qP.js";import{Y as y}from"./YAxis-ClKdpPPX.js";import{L as u}from"./Legend-GG90I1z4.js";import{L as h}from"./Line-DrVY7emk.js";import{T as g}from"./Tooltip-BV9W0Fte.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C_LVT2Dw.js";import"./resolveDefaultProps-DzJe5H0G.js";import"./get-DkFe6FfX.js";import"./axisSelectors-_X81CmoR.js";import"./redux-toolkit.esm-BonSsmvG.js";import"./index-CVpX0tUM.js";import"./index-DnUNRZTF.js";import"./viewport-ZEgbgYoS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CvQmq-62.js";import"./index-DMqk9Ude.js";import"./renderedTicksSlice-BlRDP4sW.js";import"./index-CtKVFtXY.js";import"./fillDefinitions-PBnQ_QdS.js";import"./CartesianChart-CuWjXuhH.js";import"./chartDataContext-Cu69_zy9.js";import"./CategoricalChart-DO7Anvfd.js";import"./getTicks-Dp7ydBjM.js";import"./Text-BZRbid5O.js";import"./ZIndexLayer-Cr1cPCjx.js";import"./CartesianAxis-5zfA59SD.js";import"./tags-1ets24TJ.js";import"./Layer-BvF49DIU.js";import"./Label-slJTpkZW.js";import"./types-KOVht2dx.js";import"./zoomAnimationRegistry-Jfqeb_9O.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-HOdev2to.js";import"./symbol-DGb7d8nr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-271_bd5_.js";import"./step-ejeYM7Wn.js";import"./useAnimationId-U8vWybuk.js";import"./dataEntryStyles-pDBEJZNW.js";import"./ActivePoints-C8cIWNiS.js";import"./Dot-CT3b2GAO.js";import"./activeStyles-CxywsuGm.js";import"./ErrorBarContext-DTHdi8rn.js";import"./SetGraphicalItem-DAZGnv-c.js";import"./useIsDotOffScreen-DS_0dLJ4.js";import"./ActiveShapeUtils-DCDWshdd.js";import"./useEffectiveDataKey-BC966VES.js";import"./Cross-tsb-vkRN.js";import"./Rectangle-QQQE_Mjy.js";import"./util-Dxo8gN5i.js";import"./Sector-DjO3Atu-.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
