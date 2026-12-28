import{r as f,R as e}from"./iframe-B1LV-w8m.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-ihEpXTQA.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-B0OGSED5.js";import{C as k}from"./ComposedChart-CwPtuBGE.js";import{X as K}from"./XAxis-CqEQQz8u.js";import{L as v}from"./Legend-CKam1EkQ.js";import{B as a}from"./Bar-Dh3HoaUt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-O1k858VD.js";import"./get-DkFe6FfX.js";import"./Label-d0XuY6xD.js";import"./Text-DodJ1nAo.js";import"./ZIndexLayer-BUDMFh6x.js";import"./index-B1bO65t-.js";import"./index-XJMeoYGw.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BqXyO_Og.js";import"./redux-toolkit.esm-Dyp2h4E9.js";import"./zoomAnimationRegistry-CLdVDVb2.js";import"./renderedTicksSlice-DAkR2L8m.js";import"./index-Bj-WiXNO.js";import"./index-CSwkdj7o.js";import"./axisSelectors-ckwnIhlc.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-FyLOsSu-.js";import"./tags-1ets24TJ.js";import"./Layer-B-k_7z2h.js";import"./types-DTyln5u5.js";import"./getTicks-DC-myTE2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-MU3OELFR.js";import"./index-Dva1maGe.js";import"./fillDefinitions-CgXazH7Q.js";import"./CartesianChart-QesYBiFH.js";import"./chartDataContext-B6sCqTpq.js";import"./CategoricalChart-B8grTnwz.js";import"./Symbols-B-VRZJdm.js";import"./symbol--sxFiwWu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CrEFguW3.js";import"./Rectangle-D4XsXd0l.js";import"./useAnimationId-RMq_t0rB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRUkJBKY.js";import"./tooltipContext-DyoyJSvM.js";import"./ErrorBarContext-DUnkHygN.js";import"./activeRowSelectors-BbbZTFWY.js";import"./activeStyles-BpemluXj.js";import"./SetGraphicalItem-B-S5dX3Q.js";import"./getZIndexFromUnknown-KQrJHDPO.js";import"./useEffectiveDataKey-DKeyEawm.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
