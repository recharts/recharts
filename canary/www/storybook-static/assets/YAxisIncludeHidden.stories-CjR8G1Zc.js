import{r as f,R as e}from"./iframe-BBMbOc_X.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-dk9GR8n9.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-C-j-ysJz.js";import{C as k}from"./ComposedChart-D_NIzrbX.js";import{X as K}from"./XAxis-CdrPk8fy.js";import{L as v}from"./Legend-uUIb4yv7.js";import{B as a}from"./Bar-Cv7Fn6DO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./Label-BbpM34ay.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Ciz-inVK.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./axisSelectors-Cc7XTECD.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./Layer-B2ym0fDq.js";import"./types-Cn4iB_4h.js";import"./getTicks-DdQz47DB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BPH3aO2D.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CNdncmw2.js";import"./Rectangle-DRr31MY1.js";import"./useAnimationId-ZnFjz7QQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./tooltipContext-1i8jlTrr.js";import"./ErrorBarContext-GZKJQxyj.js";import"./activeRowSelectors-cVC4HbuP.js";import"./activeStyles-CuvKckgj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./getZIndexFromUnknown-DYoAQ-Uf.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./combineBarPosition-0kbRj0H-.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
