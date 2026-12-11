import{r as f,R as e}from"./iframe-BWevS_TS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CECXExmK.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-DG8K53HJ.js";import{C as k}from"./ComposedChart-Bc1aOZtZ.js";import{X as K}from"./XAxis-Cdt1K1s0.js";import{L as v}from"./Legend-Cdezb4-_.js";import{B as a}from"./Bar-B5PDDKHb.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BPdx5XS0.js";import"./get-DkFe6FfX.js";import"./Label-vyM9HoKP.js";import"./Text-bBLBVtCi.js";import"./ZIndexLayer-DuGq1c5M.js";import"./index-Crgmincx.js";import"./index-BmkroOeY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B8CbKkkI.js";import"./redux-toolkit.esm-pXEDhFJ4.js";import"./axisSelectors-D8B5ult-.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-85TXM9Ef.js";import"./tags-1ets24TJ.js";import"./Layer-1eodbSP9.js";import"./types-B6ki1BYM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-OiutOfMP.js";import"./index-mFe1MuNo.js";import"./index-CIzUMCg5.js";import"./RechartsWrapper-D1ytBsdG.js";import"./index-C7741B9s.js";import"./fillDefinitions-DNSYyZx_.js";import"./CartesianChart-C3Ixkxoa.js";import"./chartDataContext-BgMqUNJw.js";import"./CategoricalChart-CXfN0p8Q.js";import"./Symbols-Bf8aFiWX.js";import"./symbol-Cb1CAbb7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Da-oL8hN.js";import"./Rectangle-DXt_4f5p.js";import"./useAnimationId-kJe4Q-Qc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DnUjUbfs.js";import"./tooltipContext-D4wtU21U.js";import"./ErrorBarContext-CnDhT8Gs.js";import"./activeStyles-BG5QYXNK.js";import"./SetGraphicalItem-z1Bsj6eT.js";import"./getZIndexFromUnknown-CM_0UA_i.js";import"./useEffectiveDataKey-Bh6VsBT0.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
