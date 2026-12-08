import{r as f,R as e}from"./iframe-DHWBvlXi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CLpqgkh2.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BcGk3Fc4.js";import{C as k}from"./ComposedChart-DAaqcA2r.js";import{X as K}from"./XAxis-B3HgEWrK.js";import{L as v}from"./Legend-D2M0OXFY.js";import{B as a}from"./Bar-CiVCkIvQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./Label-Ce3j4fvX.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./axisSelectors-BBOtORug.js";import"./diverging-B6iGtTLG.js";import"./CartesianAxis-DceEC92R.js";import"./Layer-C0o-r4cQ.js";import"./types-D3yZF-f4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./RechartsWrapper-XmiohhEx.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./Symbols-G-X1PO2k.js";import"./symbol-BA_r60ES.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-bOGgbKen.js";import"./uniqBy-iplBbYWS.js";import"./iteratee-PsgEQkS4.js";import"./isArguments-De_-EqMc.js";import"./dataEntryStyles-DeeYz7o-.js";import"./Rectangle-CfIe1NCb.js";import"./useAnimationId-BJhcgvzm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./tooltipContext-CuIDEWVf.js";import"./ErrorBarContext-u6mCNPCf.js";import"./activeStyles-Dvi_WpPF.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./getZIndexFromUnknown-DHK7FSF7.js";import"./useEffectiveDataKey-CpI260r0.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./omit-DVHN0DGW.js";const be={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ye=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ye as __namedExportsOrder,be as default};
