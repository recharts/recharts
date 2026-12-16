import{r as p,R as t}from"./iframe-zN14JrNE.js";import{L as m}from"./LineChart-DxnbVQz4.js";import{R as s}from"./zIndexSlice-OhZdp9Nr.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D-QMWhEr.js";import{X as d}from"./XAxis-6c-6Fx1r.js";import{Y as y}from"./YAxis-B14TZKBY.js";import{L as u}from"./Legend-C5uO-ezk.js";import{L as h}from"./Line-CEqosu6a.js";import{T as g}from"./Tooltip-Bdi8IERU.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CxyVY5Sf.js";import"./resolveDefaultProps-DN8Q4a0S.js";import"./get-DkFe6FfX.js";import"./axisSelectors-rvfV3LgQ.js";import"./redux-toolkit.esm-iaS6tUfF.js";import"./index-CgkVAarX.js";import"./index-B6YgcAmF.js";import"./polarAxisSelectors-Bunr2M5f.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNHO_Sdj.js";import"./index-DaTFpj1P.js";import"./renderedTicksSlice-hFEcgiaK.js";import"./index-Bj6dmn0v.js";import"./fillDefinitions-lMOEArmz.js";import"./CartesianChart-Cv26Wwnx.js";import"./chartDataContext-DAMOtxbX.js";import"./CategoricalChart-kTp0c58-.js";import"./CartesianAxis-CkDlzfzr.js";import"./tags-1ets24TJ.js";import"./Layer-CkSQeF9K.js";import"./Text-CQDqo5PC.js";import"./ZIndexLayer-CZAReSIy.js";import"./Label-CMMhgTcs.js";import"./types-s5GvO1EN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CR5ovuny.js";import"./symbol-B0IPbJZN.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-BAWq7xhW.js";import"./Curve-D74xf04_.js";import"./step-GpkvzVNw.js";import"./useAnimationId-DBmrxtDl.js";import"./dataEntryStyles-DDDTDgOu.js";import"./ActivePoints-I8MpBU6a.js";import"./Dot-DmolsPIz.js";import"./activeStyles-D8KZ5dTW.js";import"./ErrorBarContext-C50I6CaZ.js";import"./SetGraphicalItem-C7be782Q.js";import"./ActiveShapeUtils-D9wc2kwz.js";import"./useEffectiveDataKey-CQ5H4exv.js";import"./Cross-Bw3-8M5T.js";import"./Rectangle-Dc974r7R.js";import"./util-Dxo8gN5i.js";import"./Sector-Ds5XGR2n.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
