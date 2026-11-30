import{r as f,R as e}from"./iframe-CLjAZ6fH.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-DfgAQ81-.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B-zcw-yW.js";import{C as k}from"./ComposedChart-DBtLqul2.js";import{X as K}from"./XAxis-CNnnXxqK.js";import{L as v}from"./Legend-C2GvWYgF.js";import{B as a}from"./Bar-BmL2Y0eD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-hyEQfTmj.js";import"./get-CjriyByo.js";import"./Label-Db8dbtGw.js";import"./Text-CDSRSkDO.js";import"./ZIndexLayer-DYI47zkC.js";import"./index-DCTUDJjN.js";import"./index-CmVLc0xa.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BynoOCEv.js";import"./redux-toolkit.esm-BosKScP1.js";import"./axisSelectors-BJBbgfhX.js";import"./diverging-7VNDEr8m.js";import"./CartesianAxis-BjxDgoLD.js";import"./Layer-D0CvW4KL.js";import"./types-CIDMengU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-De7GeHhd.js";import"./index-CPw6Kwlx.js";import"./index-fvB9LblF.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-NkDS8Mka.js";import"./index-D93lACj_.js";import"./fillDefinitions-bpMWBWY7.js";import"./CartesianChart-DibSnEr6.js";import"./chartDataContext-qTZNIBBw.js";import"./CategoricalChart-PAt1mIbO.js";import"./Symbols-DfORiZT4.js";import"./symbol-II3iVwhD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-C17mk9q7.js";import"./uniqBy-BLFRmsxj.js";import"./iteratee-Bg96C2dz.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-Czizh1w9.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CD-SJwdJ.js";import"./useAnimationId-BOcO0Pyf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUWlkVg2.js";import"./tooltipContext-B8QD-eB7.js";import"./ErrorBarContext-rVmjQkE-.js";import"./activeStyles-C2VhuItL.js";import"./SetGraphicalItem-BEAL6MxF.js";import"./getZIndexFromUnknown-BlFWu4PQ.js";import"./useEffectiveDataKey-OAxZIkT1.js";import"./useZoomAwareAnimation-8kyr0O32.js";import"./omit-Bvh5zO_F.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
