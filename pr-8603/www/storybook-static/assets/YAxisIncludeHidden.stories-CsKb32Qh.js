import{r as f,R as e}from"./iframe-DffnPN3Y.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-Chb7mDZK.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CTQkZ4x2.js";import{C as k}from"./ComposedChart-cR0gi9jf.js";import{X as K}from"./XAxis-DgsY0-yi.js";import{L as v}from"./Legend-BxOv1HFm.js";import{B as a}from"./Bar-Bz830DIP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./Label-BzxYTUUg.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BzMdEak7.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./axisSelectors-DIwkjS3z.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./Layer-BRoSoKk9.js";import"./types-DzOVUO01.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./RechartsWrapper-CRmi6z0E.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BU0pUtjF.js";import"./Rectangle-BE4_5a4h.js";import"./useAnimationId-BxQV5ics.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./tooltipContext-CUEsJE4d.js";import"./ErrorBarContext-BCO1Yl4v.js";import"./activeStyles-COT7ew1Y.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./getZIndexFromUnknown-D3wK7F3H.js";import"./useEffectiveDataKey-DdZqu43M.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
