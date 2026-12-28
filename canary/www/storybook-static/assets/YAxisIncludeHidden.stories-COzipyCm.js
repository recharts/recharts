import{r as f,R as e}from"./iframe-ClyQm9Hu.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-PLDxn9zD.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DfMt2igK.js";import{C as k}from"./ComposedChart-h5XJDKgC.js";import{X as K}from"./XAxis-CcNUqOS1.js";import{L as v}from"./Legend-CRECyDwl.js";import{B as a}from"./Bar-98M0MZYc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./Label-D7MPh_ik.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Cp0ZMX8L.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./axisSelectors-C0NxymxZ.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./Layer-D7GVbr9D.js";import"./types-ByTpv0Jb.js";import"./getTicks-BJ3-elpJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CVhhxEIN.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./Symbols-CvgHV1LI.js";import"./symbol-DLI50iZF.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DUUF-nm_.js";import"./Rectangle-BIsYiJyF.js";import"./useAnimationId-DaUvde8G.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./tooltipContext-D_H1r4ZI.js";import"./ErrorBarContext-AJCq8Esr.js";import"./activeRowSelectors-DGGLiIBm.js";import"./activeStyles-9-E35Z25.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./getZIndexFromUnknown-CaiuVF0m.js";import"./useEffectiveDataKey-Dz00ls3k.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
