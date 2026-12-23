import{r as f,R as e}from"./iframe-DYYuZCZS.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-CJdt2iJv.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-yfvzA1mX.js";import{C as k}from"./ComposedChart-CjkQm89X.js";import{X as K}from"./XAxis-P7lX4zRn.js";import{L as v}from"./Legend-BFmkbkIN.js";import{B as a}from"./Bar-CykuyUxc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJEOKx69.js";import"./get-DkFe6FfX.js";import"./Label-BlYmMk0d.js";import"./Text-C1kVemD1.js";import"./ZIndexLayer-D1gLYWsL.js";import"./index-DpTf6a3Q.js";import"./index-B_cZDBpE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D8iXkLGd.js";import"./redux-toolkit.esm-BD4_334G.js";import"./axisSelectors-CHiohvx5.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DBy9meN9.js";import"./tags-1ets24TJ.js";import"./Layer-ha00ESEQ.js";import"./types-E17i3A0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CA-rjRlz.js";import"./index-fbfwLtJh.js";import"./index-DkhS0MM0.js";import"./RechartsWrapper-CDrGCXyh.js";import"./index-fSUBMeYJ.js";import"./fillDefinitions-DEdbRqSS.js";import"./CartesianChart-DHt8BCc9.js";import"./chartDataContext-B2viTni4.js";import"./CategoricalChart-Dp9NOzoJ.js";import"./Symbols-CsN5wkmr.js";import"./symbol-Dv0xUUqm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DalEWlOE.js";import"./Rectangle-C9_aGEgF.js";import"./useAnimationId-DkEMw7Ih.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-geei6-s4.js";import"./tooltipContext-Mm9DHr9b.js";import"./ErrorBarContext-D4Bdfn37.js";import"./activeStyles-L24P-zTj.js";import"./SetGraphicalItem-Co77mLp5.js";import"./getZIndexFromUnknown-DwSI9JWJ.js";import"./useEffectiveDataKey-CoQZ6l1M.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
