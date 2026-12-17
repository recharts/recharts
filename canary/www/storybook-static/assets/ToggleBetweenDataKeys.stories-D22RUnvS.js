import{r as p,R as t}from"./iframe-P8ovW-_7.js";import{L as m}from"./LineChart-CalBGPom.js";import{R as s}from"./zIndexSlice-mKppo-OL.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DA50-rKP.js";import{X as d}from"./XAxis-DUPr5x5Q.js";import{Y as y}from"./YAxis-DAFuV79q.js";import{L as u}from"./Legend-BdnLZE-t.js";import{L as h}from"./Line-D2YSjpL3.js";import{T as g}from"./Tooltip-awHoojKJ.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DUP1gual.js";import"./resolveDefaultProps-Dkz5wpj6.js";import"./get-DkFe6FfX.js";import"./axisSelectors-C0BNGVLs.js";import"./redux-toolkit.esm-DR4kJMNV.js";import"./index-CodwTNbe.js";import"./index-x7ax77-B.js";import"./polarAxisSelectors-BoWy9YW3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Ch9uENXO.js";import"./index-CN0znjB6.js";import"./renderedTicksSlice-D4rKNl5g.js";import"./index-B3VeuVSS.js";import"./fillDefinitions-v8udK-mX.js";import"./CartesianChart-DLAVGbek.js";import"./chartDataContext-CAAsOZyQ.js";import"./CategoricalChart-Dou6nFdI.js";import"./CartesianAxis-C1UUB0s3.js";import"./tags-1ets24TJ.js";import"./Layer-BKBohMe5.js";import"./Text-D_PTffIw.js";import"./ZIndexLayer-Cr0fNRdm.js";import"./Label-efrstdxO.js";import"./types-ChVOpep4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-9xSJn1_v.js";import"./symbol-Ckrif7dd.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getMaxDotSize-DF8W743d.js";import"./dataEntryStyles-fSTlXJHJ.js";import"./Curve-BU6FQ8vc.js";import"./step-CmGqtx4F.js";import"./useAnimationId-D0XDwsB0.js";import"./ActivePoints-BLc4ot4W.js";import"./Dot-DxiZ0UXu.js";import"./activeStyles-Btme3yUx.js";import"./ErrorBarContext-BcNzdga2.js";import"./SetGraphicalItem-BmHnZ3PX.js";import"./ActiveShapeUtils-bWKfjmYB.js";import"./useEffectiveDataKey-B6Y2-BiT.js";import"./Cross-Bcx2pP9m.js";import"./Rectangle-DrdrQ44-.js";import"./util-Dxo8gN5i.js";import"./Sector-ugwPruxd.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
