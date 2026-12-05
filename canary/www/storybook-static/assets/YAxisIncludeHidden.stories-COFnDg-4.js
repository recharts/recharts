import{r as f,R as e}from"./iframe-BtJt4our.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BjUAualo.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CnSe_5jk.js";import{C as k}from"./ComposedChart-Kg0ZXkfh.js";import{X as K}from"./XAxis-Cj4flwiW.js";import{L as v}from"./Legend-HSCgcM33.js";import{B as a}from"./Bar-DN7IFoU_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PyxNW1eH.js";import"./get-cmkoey9f.js";import"./Label-C9sw7ilR.js";import"./Text-gx4ATcmq.js";import"./ZIndexLayer-DO17hReO.js";import"./index-DB9ZmJxt.js";import"./index-DMs1urvs.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-68NMU0e0.js";import"./redux-toolkit.esm-DEo4jN-X.js";import"./axisSelectors-BYozEhWd.js";import"./diverging-C52VdYLs.js";import"./CartesianAxis-WDBMpXkL.js";import"./Layer-BMwMRa-6.js";import"./types-BuUAZwO7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DqIhkxIT.js";import"./index-CwlQ9Gwi.js";import"./index-DwKh4NHq.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-D-XzwAxn.js";import"./index-BJFLQaGc.js";import"./fillDefinitions-BBoWknUI.js";import"./CartesianChart-BuwSyikS.js";import"./chartDataContext-DK2bnUX_.js";import"./CategoricalChart-CqJYAys7.js";import"./Symbols-ksIsBYuj.js";import"./symbol-Dd-rEJuO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-znYUHvWi.js";import"./uniqBy-B96A2VjN.js";import"./iteratee-DEHOkfV2.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-DURJlRUN.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-QmWPneC_.js";import"./useAnimationId-CbsIDU41.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BDgL5gJi.js";import"./tooltipContext-Q6Yo8FyG.js";import"./ErrorBarContext-VvqjBw1u.js";import"./activeStyles-ZcCoRK7M.js";import"./SetGraphicalItem-DVtO0v3B.js";import"./getZIndexFromUnknown-BQ6Iiks5.js";import"./useEffectiveDataKey-B_tV3pjU.js";import"./useZoomAwareAnimation-C9GJPFpm.js";import"./omit-DridRoX1.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
