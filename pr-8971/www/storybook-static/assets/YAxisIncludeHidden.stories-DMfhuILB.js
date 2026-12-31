import{r as f,R as e}from"./iframe-fxXOGGFJ.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-7xxPCl5s.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ANnOZCR4.js";import{C as k}from"./ComposedChart-B4wMaIF-.js";import{X as K}from"./XAxis-CjGJWQ8W.js";import{L as v}from"./Legend-TlrM0yKl.js";import{B as a}from"./Bar-DIJ7HQz4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D65PdDQf.js";import"./get-DkFe6FfX.js";import"./Label-DYUQmiOV.js";import"./Text-DqUdGcjc.js";import"./ZIndexLayer-D5r5QeH4.js";import"./index-BBAptbjI.js";import"./index-eqkRxEhB.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BGTmJTTH.js";import"./redux-toolkit.esm-NNfPfEDG.js";import"./zoomAnimationRegistry-C36DQqXA.js";import"./renderedTicksSlice-CRe6YrOc.js";import"./index-C2WKMQmN.js";import"./index-VjyPOBY2.js";import"./axisSelectors-CUYPvWCK.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-9Lw_USqR.js";import"./tags-1ets24TJ.js";import"./Layer-CMlCeTA1.js";import"./types-qibUZlb0.js";import"./getTicks-CTPIAhJe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BvzjDTss.js";import"./index-C83H5wcw.js";import"./fillDefinitions-BgSeNuLm.js";import"./CartesianChart-82Ipb7N8.js";import"./chartDataContext-Bmp9FsS7.js";import"./CategoricalChart-CwOofm3n.js";import"./Symbols-C_ohCHGx.js";import"./symbol--OsKWJvr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BlFv6p-n.js";import"./Rectangle-Bb-63nVm.js";import"./useAnimationId-DewFjA9Z.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C57bNLqn.js";import"./tooltipContext-DYXvGU3d.js";import"./ErrorBarContext-CaTBC_Bc.js";import"./activeRowSelectors-Mgc1eXoC.js";import"./activeStyles-CljZQPjT.js";import"./SetGraphicalItem-Cr1ubbld.js";import"./getZIndexFromUnknown-BHoNOqxS.js";import"./useEffectiveDataKey-DsNnBcB5.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Le as __namedExportsOrder,He as default};
