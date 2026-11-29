import{r as p,R as t}from"./iframe-B92na48I.js";import{L as n}from"./LineChart-CE43dJsC.js";import{R as s}from"./zIndexSlice-DW3y1ABj.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CtbrnESF.js";import{X as d}from"./XAxis-CxZvJIOE.js";import{Y as y}from"./YAxis-EydTEFfS.js";import{L as u}from"./Legend-CYew3gco.js";import{L as h}from"./Line-NFCUVfTP.js";import{T as g}from"./Tooltip-3uf37D0K.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Byb9LK0l.js";import"./resolveDefaultProps-DHZF0air.js";import"./get-CjriyByo.js";import"./axisSelectors-DxYk_FL0.js";import"./redux-toolkit.esm-Hqt_jeL3.js";import"./index-St5GVOCn.js";import"./index-BUP1LnQ-.js";import"./polarAxisSelectors-Bl0uaXnM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-oWGp4X9q.js";import"./index-Ctl_6pfh.js";import"./index-CaF59ucd.js";import"./renderedTicksSlice-D4V2BRFh.js";import"./index-CvqTBBls.js";import"./fillDefinitions-EDWQam_6.js";import"./CartesianChart-CHKvVOda.js";import"./chartDataContext-CFBlzNQB.js";import"./CategoricalChart-DpOaLd4g.js";import"./CartesianAxis-ou2TV1V0.js";import"./Layer-CSkMjc0P.js";import"./Text-BPGN8Jd5.js";import"./ZIndexLayer-CNpsMA2k.js";import"./Label-Crpjx1ju.js";import"./types-UmPV5Hpb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-BLQydC5i.js";import"./symbol-Cgnsch1o.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DcVE0Bih.js";import"./uniqBy-uktRAi5x.js";import"./iteratee-CdU6DWeb.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BclJolnX.js";import"./Curve-Cp1c1ab1.js";import"./step-CX7u3vzI.js";import"./dataEntryStyles-BgU-ys9D.js";import"./ActivePoints-BJGtU42y.js";import"./Dot-BKbvTXX_.js";import"./activeStyles-Cm2KRlBC.js";import"./useAnimationId-OzC2qqWk.js";import"./ErrorBarContext-DSmI776o.js";import"./SetGraphicalItem-DMiaCKvC.js";import"./ActiveShapeUtils-V0Ex0b07.js";import"./useEffectiveDataKey-CnYzPBM7.js";import"./Cross-ZMAfla69.js";import"./Rectangle-XQDMAnFT.js";import"./util-Dxo8gN5i.js";import"./Sector-BO6wNzW1.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
