import{R as t}from"./iframe-DffnPN3Y.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Chb7mDZK.js";import{R as l}from"./zIndexSlice-CTQkZ4x2.js";import{C as x}from"./ComposedChart-cR0gi9jf.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Bz830DIP.js";import{L as a}from"./Line-CJitxU0a.js";import{X as c}from"./XAxis-DgsY0-yi.js";import{T as g}from"./Tooltip-BdpiisSO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DdfH7rS-.js";import"./get-DkFe6FfX.js";import"./Label-BzxYTUUg.js";import"./Text-Bk10xAvL.js";import"./ZIndexLayer-Bzdo0YUk.js";import"./index-BCm3qEyW.js";import"./index-BiZDg734.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BzMdEak7.js";import"./redux-toolkit.esm-CZeOgQH8.js";import"./axisSelectors-DIwkjS3z.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BKY-RN-p.js";import"./tags-1ets24TJ.js";import"./Layer-BRoSoKk9.js";import"./types-DzOVUO01.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-62UAK5Aj.js";import"./index-EOlUdbTj.js";import"./index-DVyYvEbO.js";import"./RechartsWrapper-CRmi6z0E.js";import"./index-B-X_Xmgq.js";import"./fillDefinitions-CwIxYpIg.js";import"./CartesianChart-C8SZSQlc.js";import"./chartDataContext-ByoFagNN.js";import"./CategoricalChart-D3gIGPw5.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BU0pUtjF.js";import"./Rectangle-BE4_5a4h.js";import"./useAnimationId-BxQV5ics.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B_mOi1mX.js";import"./tooltipContext-CUEsJE4d.js";import"./ErrorBarContext-BCO1Yl4v.js";import"./activeStyles-COT7ew1Y.js";import"./SetGraphicalItem-CC0g6F2E.js";import"./getZIndexFromUnknown-D3wK7F3H.js";import"./useEffectiveDataKey-DdZqu43M.js";import"./getRadiusAndStrokeWidthFromDot-BBxGKqX_.js";import"./Curve-CSo0a3cp.js";import"./step-ppff7pcR.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D7578Yo6.js";import"./Dot-CX9F2hrN.js";import"./Symbols-BiSPIcZw.js";import"./symbol-7kuHq0TL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-MrjmSPq2.js";import"./Sector-Z_Qf5P_X.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
