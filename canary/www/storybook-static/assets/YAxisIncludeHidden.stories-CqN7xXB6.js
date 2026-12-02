import{r as f,R as e}from"./iframe-BaYJx1MN.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-C1N7zIs2.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C_8TXGGF.js";import{C as k}from"./ComposedChart-BAW4mTOb.js";import{X as K}from"./XAxis-Cc-C8TEq.js";import{L as v}from"./Legend-CYFUQb0L.js";import{B as a}from"./Bar-CLDliiIr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-4h9DXR8m.js";import"./get-cmkoey9f.js";import"./Label-iorzfIP_.js";import"./Text-DqWSOCFS.js";import"./ZIndexLayer-B5ECna8q.js";import"./index-BDXd3Fph.js";import"./index-BP5AlJBz.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Bg2SOjeJ.js";import"./redux-toolkit.esm-DSG5goBG.js";import"./axisSelectors-DgZOqvvO.js";import"./diverging-D3YKohUA.js";import"./CartesianAxis-CpFMre2R.js";import"./Layer-_O9Bp6nY.js";import"./types-lsSlN2qx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BYr-OZk1.js";import"./index-6NR78tZR.js";import"./index-4nzt0tdo.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-CIAYeDMC.js";import"./index-P_yhpUNR.js";import"./fillDefinitions-Ahp2Bd22.js";import"./CartesianChart-GMxhAJoC.js";import"./chartDataContext-DTIIYxs6.js";import"./CategoricalChart-DlQd5OFG.js";import"./Symbols-nBWjqsHZ.js";import"./symbol-BCafST5C.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D-eW9o-0.js";import"./uniqBy-sKxZ-NeZ.js";import"./iteratee-D4zkJ7ds.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DetW9Iov.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BtvqD-nw.js";import"./useAnimationId-CxgSBn0H.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DhWrFlLr.js";import"./tooltipContext-DqLSRZs3.js";import"./ErrorBarContext-BoikVv-J.js";import"./activeStyles-Chc45t2_.js";import"./SetGraphicalItem-DJvoUFS4.js";import"./getZIndexFromUnknown-DA6g0LOc.js";import"./useEffectiveDataKey-cYwL_QdQ.js";import"./useZoomAwareAnimation-CqMhKY1Q.js";import"./omit-B28JCDtY.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
