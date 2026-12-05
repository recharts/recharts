import{r as f,R as e}from"./iframe-DVKB1Cvi.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Y9BzyWGM.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BQOz6z2v.js";import{C as k}from"./ComposedChart-Co76Y9p-.js";import{X as K}from"./XAxis-DOvsSkDS.js";import{L as v}from"./Legend-BL9FSbp2.js";import{B as a}from"./Bar-BvT7qS2_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./Label-DRd7kwT3.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./axisSelectors-BzKH_6xp.js";import"./diverging-DnGITasq.js";import"./CartesianAxis-wU3xU0md.js";import"./Layer-CvzdCOZ-.js";import"./types-CXZZ3_Fj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-C-X8Pb32.js";import"./index-B4vvq0GJ.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-6qwXUNH_.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-B-RmqOKk.js";import"./uniqBy-CRtBRWW_.js";import"./iteratee-CY05I6kt.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CrKLSj-U.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-EA_cEMQ9.js";import"./useAnimationId-BaNDHDHm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./tooltipContext-C-8yOGJE.js";import"./ErrorBarContext-DJPh77Ex.js";import"./activeStyles-BH16cxpJ.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./getZIndexFromUnknown-BSC-sVwa.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./omit-Cbse_hoe.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
