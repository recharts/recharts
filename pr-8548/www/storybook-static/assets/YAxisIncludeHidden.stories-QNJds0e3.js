import{r as f,R as e}from"./iframe-CUqUbypN.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-I2w3cHIn.js";import{Y as l}from"./YAxis-BeusLg1P.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-lC-_4PIL.js";import{C as k}from"./ComposedChart-BnnKnLw6.js";import{X as K}from"./XAxis-Bw2ULL2n.js";import{L as v}from"./Legend-BrkczxEf.js";import{B as a}from"./Bar-DAjgWT0F.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./Label-B1xfWxoz.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B640eVEr.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./axisSelectors-C1s2Rc9T.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./Layer-8rtJ-vac.js";import"./types-DJz07Q7u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./RechartsWrapper-DbmU80Rr.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./Symbols-B0jEdaU4.js";import"./symbol-CAG0Lum6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-EPaO6kc6.js";import"./Rectangle-NbDRa27_.js";import"./useAnimationId-OKdHl6Hy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./tooltipContext-DYV9-dMn.js";import"./ErrorBarContext-OyZA6WIG.js";import"./activeStyles-d8E7sJJH.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./getZIndexFromUnknown-KsHLI01N.js";import"./useEffectiveDataKey-DN_0lQoy.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
