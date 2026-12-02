import{r as f,R as e}from"./iframe-ssB97VFy.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-pi51liIP.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BkO4yXRr.js";import{C as k}from"./ComposedChart-dXAu67fD.js";import{X as K}from"./XAxis-DXICTPjs.js";import{L as v}from"./Legend-rcihW9h6.js";import{B as a}from"./Bar-C8kn3QNK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./Label-qRv1ypnL.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-yumvlOGB.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./axisSelectors-B0pxib0x.js";import"./diverging-CLxxagxu.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-qpoBbeFm.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Dkmna_kS.js";import"./uniqBy-p6M3qZpq.js";import"./iteratee-CbgUdRWp.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CVmW7y1P.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D85du6Ul.js";import"./useAnimationId-70lPX6YO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./tooltipContext-ChUGbQkQ.js";import"./ErrorBarContext-DKewM9a9.js";import"./activeStyles-QTzZtqU-.js";import"./SetGraphicalItem-81L1GKna.js";import"./getZIndexFromUnknown-BQ2XJ3U5.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./omit-B5OjWRKj.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
