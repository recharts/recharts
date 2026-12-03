import{r as f,R as e}from"./iframe-B_NmAODX.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-Co9zJmRx.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-ClRJZ3Mt.js";import{C as k}from"./ComposedChart-BXsAgxBb.js";import{X as K}from"./XAxis-CcXOGxhd.js";import{L as v}from"./Legend--RFWkBB7.js";import{B as a}from"./Bar-B2HNVL2w.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dk4uZvN4.js";import"./get-cmkoey9f.js";import"./Label-BJsND3OJ.js";import"./Text-1l6lXAfF.js";import"./ZIndexLayer-BQu19ELK.js";import"./index-B-Gs1CZ-.js";import"./index-CPJTj4mT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-ChBMfYOY.js";import"./redux-toolkit.esm-BBBcIDzG.js";import"./axisSelectors-SV2IKpms.js";import"./diverging-73QvUf73.js";import"./CartesianAxis-Bw61PZO-.js";import"./Layer-BEMo-E78.js";import"./types--ZMhxn0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DNNdiXWj.js";import"./index-D-3roin6.js";import"./index-DENQp1kg.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BEpoXhiC.js";import"./index-yaJk9E-N.js";import"./fillDefinitions-w-Y0wSDQ.js";import"./CartesianChart-BPbP_yBa.js";import"./chartDataContext-D2D7aX4n.js";import"./CategoricalChart-BuV-yIqY.js";import"./Symbols-DlHKEV7_.js";import"./symbol-GjD_mDXz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DgrJzGjY.js";import"./uniqBy-B8PxYBKO.js";import"./iteratee-zyndTKxM.js";import"./isArguments-D_mRQkS-.js";import"./dataEntryStyles-CiwmXCqG.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-_Ag5h-uk.js";import"./useAnimationId-Dd8zO8vN.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B8KYFem6.js";import"./tooltipContext-CZpxgb0D.js";import"./ErrorBarContext-BF79HnbU.js";import"./activeStyles-BWi4cPw7.js";import"./SetGraphicalItem-BIfHOcTv.js";import"./getZIndexFromUnknown-D49W7Y8b.js";import"./useEffectiveDataKey-CrzFZ-dC.js";import"./useZoomAwareAnimation-CkhF_NyA.js";import"./omit-IMdJzXAN.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
