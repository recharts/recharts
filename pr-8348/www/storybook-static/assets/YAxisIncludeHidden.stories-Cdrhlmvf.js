import{r as f,R as e}from"./iframe-BKzJYq-W.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-CGcK6Uqy.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Bo2HlutJ.js";import{C as k}from"./ComposedChart-CRxZ08KA.js";import{X as K}from"./XAxis-ClXglpUg.js";import{L as v}from"./Legend-4IwMUSmd.js";import{B as a}from"./Bar-Cgnt8Jvx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./Label-p7DKmrZY.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./axisSelectors-x0CyuCal.js";import"./diverging-DNmHDIPB.js";import"./CartesianAxis-DAmhCyYu.js";import"./Layer-BNqmXayE.js";import"./types-XdbnUFTu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BoOoUR1N.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-ClZJbInU.js";import"./uniqBy-DGnWOrvI.js";import"./iteratee-CHfn29vD.js";import"./isArguments-yB-y1yaH.js";import"./dataEntryStyles-DmU12emx.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-54Nr-ctH.js";import"./useAnimationId-a5POhm6p.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./tooltipContext-D-sKB6uG.js";import"./ErrorBarContext-jN8iwbKI.js";import"./activeStyles-CPucStiH.js";import"./SetGraphicalItem-m30VPtuY.js";import"./getZIndexFromUnknown-Cq8K3Nnx.js";import"./useEffectiveDataKey-Dt60_L_z.js";import"./omit-DA4oMCxV.js";const Ye={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},He=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,He as __namedExportsOrder,Ye as default};
