import{r as f,R as e}from"./iframe-Bzy1R4Mh.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CpMHbikW.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C4QPC27d.js";import{C as k}from"./ComposedChart-BYS_Ykja.js";import{X as K}from"./XAxis-BXDQCwlg.js";import{L as v}from"./Legend-fMbgxgwJ.js";import{B as a}from"./Bar-CrQ7nV_v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./Label-kKpb4Fte.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CV12QELh.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./axisSelectors-DG2-qV7n.js";import"./diverging-D3o20Fs7.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CbUFGcji.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CtrsEq_1.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bk4SPnGN.js";import"./useAnimationId-DPO7VrZV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./tooltipContext-Dcr5p3av.js";import"./ErrorBarContext-Ceegd3QO.js";import"./activeStyles-DrXJZYoa.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./getZIndexFromUnknown-DuVwP8LG.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./omit-DUtDjiIG.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
