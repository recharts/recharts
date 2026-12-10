import{r as f,R as e}from"./iframe-DfbO148v.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-FnSKNyz2.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-Be8bztv6.js";import{C as k}from"./ComposedChart-qKcpe_nX.js";import{X as K}from"./XAxis-BGS0Ca2Y.js";import{L as v}from"./Legend-DO41PVJu.js";import{B as a}from"./Bar-T9i2zV6t.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xrRSvNv1.js";import"./get-DkFe6FfX.js";import"./Label-iwTK87Oa.js";import"./Text-Dv5xaDFT.js";import"./ZIndexLayer-hxKWzcw1.js";import"./index-Di8UUcoH.js";import"./index-CWji_-e3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sjsRmpZN.js";import"./redux-toolkit.esm-CsQ8XBsT.js";import"./axisSelectors-5-MbwJRB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-E0fusCD6.js";import"./tags-1ets24TJ.js";import"./Layer-BgBWu4R5.js";import"./types-CPgAojsE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-De6RELiH.js";import"./index-DnK9eoTi.js";import"./index-CbxK10Jv.js";import"./RechartsWrapper-Dms_V5xQ.js";import"./index-C0FYOYbw.js";import"./fillDefinitions-DobFKkX8.js";import"./CartesianChart-CObfmCtS.js";import"./chartDataContext-DUOx4IXX.js";import"./CategoricalChart-PLgljICc.js";import"./Symbols-BV_oYieA.js";import"./symbol-CH3sH93J.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BoorSRio.js";import"./Rectangle-BGre-N5x.js";import"./useAnimationId-DiylEWMe.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCiSqHHc.js";import"./tooltipContext-C9QeY5WQ.js";import"./ErrorBarContext-Bwj9cmHb.js";import"./activeStyles-jSuhu9Ax.js";import"./SetGraphicalItem-BTSp1Y3M.js";import"./getZIndexFromUnknown-BOLQZIzZ.js";import"./useEffectiveDataKey-C_-xsegT.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
