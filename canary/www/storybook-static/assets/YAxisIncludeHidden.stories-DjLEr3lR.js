import{r as f,R as e}from"./iframe-B_rbGq3-.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CDEYZxhu.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DQ7pVdRR.js";import{C as k}from"./ComposedChart-Co3GAvkI.js";import{X as K}from"./XAxis-BB1o0prI.js";import{L as v}from"./Legend-DLs5BgB2.js";import{B as a}from"./Bar-DUl9kfZT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bcmz-gMC.js";import"./get-DkFe6FfX.js";import"./Label-D8M7JZUc.js";import"./Text-D1yI8Muj.js";import"./ZIndexLayer-Cj92Vshx.js";import"./index-Cyst5W9O.js";import"./index-DewLIGi5.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-CGWN-1g_.js";import"./redux-toolkit.esm-Dt29j-0S.js";import"./zoomAnimationRegistry-CCAWZE6T.js";import"./renderedTicksSlice-Ct7Yi_2k.js";import"./index-6TS4DFW2.js";import"./index-4ccL3uxv.js";import"./axisSelectors-DftMuDbh.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BxDRCudw.js";import"./tags-1ets24TJ.js";import"./Layer-Dze7eeYU.js";import"./types-D6OpPsGY.js";import"./getTicks-BoiYSWqk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CoC42r7C.js";import"./index-Dkjdih4y.js";import"./fillDefinitions-NXzVAMYj.js";import"./CartesianChart-DB7qV3_1.js";import"./chartDataContext-CdoLWt57.js";import"./CategoricalChart-D71g1yVg.js";import"./Symbols-CQWSMuQ8.js";import"./symbol-Ds1XFfjv.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DgJGgeyD.js";import"./Rectangle-TYoyWM90.js";import"./useAnimationId-Dk6wJ2gI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-3GiNVE48.js";import"./tooltipContext-CXObvala.js";import"./ErrorBarContext-Dm7Zrhli.js";import"./activeRowSelectors-Dq9SMD84.js";import"./activeStyles-CQ84n4Xu.js";import"./SetGraphicalItem-D7wzO_R7.js";import"./getZIndexFromUnknown-BVFvQqlW.js";import"./useEffectiveDataKey-CdxDd6Ql.js";const He={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Le=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
