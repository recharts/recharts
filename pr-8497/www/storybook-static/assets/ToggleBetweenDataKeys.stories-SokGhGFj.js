import{r as p,R as t}from"./iframe-CGs80pCS.js";import{L as n}from"./LineChart-DodtFcoF.js";import{R as s}from"./zIndexSlice-DEyeiDMi.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-nrTNZj2Q.js";import{X as d}from"./XAxis-CSl9URwm.js";import{Y as y}from"./YAxis-CZaMvbP8.js";import{L as u}from"./Legend-DM09N3SM.js";import{L as h}from"./Line-C7CKZlJ2.js";import{T as g}from"./Tooltip-DwdZbdAp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BIGuByqD.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./axisSelectors-DJCFMj8s.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BohpNmMC.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./CartesianAxis-42gomfHr.js";import"./Layer-DEw5ZKEv.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./Label-BpPoOZgK.js";import"./types-BH2OR6Ix.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DAn-2NDT.js";import"./symbol-DtqeRBwF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-ByNBm4sm.js";import"./uniqBy-Co2CXFsi.js";import"./iteratee-DlWdZSBQ.js";import"./isArguments-DtOz2lZU.js";import"./getRadiusAndStrokeWidthFromDot-SPkJrp1_.js";import"./Curve-Wq00fG0Q.js";import"./step-CP2p-reP.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./dataEntryStyles-C7RTP3VC.js";import"./ActivePoints-CNrS4Du9.js";import"./Dot-djFbJuav.js";import"./activeStyles-DLwuS5s5.js";import"./useAnimationId-D-47MHs4.js";import"./ErrorBarContext-9wKp8w6X.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./useEffectiveDataKey-BWsFaNIW.js";import"./Cross-DDIv97IH.js";import"./Rectangle-ZWu6rvSW.js";import"./util-Dxo8gN5i.js";import"./Sector-BAzVrg_y.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
