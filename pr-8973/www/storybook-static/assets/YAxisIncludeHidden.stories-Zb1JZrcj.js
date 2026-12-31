import{r as f,R as e}from"./iframe-CPvxloKG.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-B7pXQHo9.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ByjB8jSj.js";import{C as k}from"./ComposedChart-Ch7c-5L2.js";import{X as K}from"./XAxis-Bu78uszS.js";import{L as v}from"./Legend-Z5YZ2q_h.js";import{B as a}from"./Bar-B0gbu14A.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CX--t6wj.js";import"./get-DkFe6FfX.js";import"./Label-DX_dgRrz.js";import"./Text-CO5K6Qk9.js";import"./ZIndexLayer-DKLpy8s2.js";import"./index-BMBjg64P.js";import"./index-CcGUBG9N.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-u_s62_-G.js";import"./redux-toolkit.esm-BPfGM0UO.js";import"./zoomAnimationRegistry-Jgzp-3W-.js";import"./renderedTicksSlice-DG4Ub93x.js";import"./index-Cy3yz5-h.js";import"./index-WCO87muc.js";import"./axisSelectors-BpgMU7gT.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-C9jEP-ZJ.js";import"./tags-1ets24TJ.js";import"./Layer-D7t6myoG.js";import"./types-BoNRr0Gt.js";import"./getTicks-CyXwXNac.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DxZ6nUDc.js";import"./index-1BijX_WV.js";import"./fillDefinitions-upGl5Hwb.js";import"./CartesianChart-Cj66w-MQ.js";import"./chartDataContext-DSwiNLHn.js";import"./CategoricalChart-XY4ZGoR7.js";import"./Symbols-CfddKfo7.js";import"./symbol-9H2w6PeS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CElVtopo.js";import"./Rectangle-C_UsxsLz.js";import"./useAnimationId-lwBtZNzD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJTGawMb.js";import"./tooltipContext-DCYPnFiy.js";import"./ErrorBarContext-MrE16R4a.js";import"./activeRowSelectors-CDMr00vq.js";import"./activeStyles-DMMPTXcZ.js";import"./SetGraphicalItem-9U5XtdQh.js";import"./getZIndexFromUnknown-BUG0VYuz.js";import"./useEffectiveDataKey-BNZdDgw1.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
