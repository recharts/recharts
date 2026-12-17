import{R as t}from"./iframe-DkI7AxNy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BXXKGDnw.js";import{R as l}from"./zIndexSlice-DUtlLSVy.js";import{C as x}from"./ComposedChart-BqgqvRh2.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C3YsIZ2t.js";import{L as a}from"./Line-Do-5_uSA.js";import{X as c}from"./XAxis-BlTj3qSe.js";import{T as g}from"./Tooltip-BtNGSEUP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BX2N-6Zm.js";import"./get-DkFe6FfX.js";import"./Label-B_0P_Bzf.js";import"./Text-CVlsF6Eh.js";import"./ZIndexLayer-Bq3ZtFY7.js";import"./index-UfLQ117P.js";import"./index-DrjVzL2x.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CxLr9SDH.js";import"./redux-toolkit.esm-DBkhur-z.js";import"./axisSelectors-D6-pPTzY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CHB0FcVj.js";import"./tags-1ets24TJ.js";import"./Layer-BRuLR50D.js";import"./types-B2gkiDU1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BdDC14xT.js";import"./index-8NhOQnT4.js";import"./index-D9UxV_BF.js";import"./RechartsWrapper-D9QFgefz.js";import"./index-BseWBipC.js";import"./fillDefinitions-C9pU1Ni0.js";import"./CartesianChart-UEMa6PK6.js";import"./chartDataContext-DzlxxKTE.js";import"./CategoricalChart-CK2lmkR9.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIsaa1Ed.js";import"./Rectangle-B-YNDrZo.js";import"./useAnimationId-BezCjxqk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DzmPcg37.js";import"./tooltipContext-DVQswqbQ.js";import"./ErrorBarContext-D7YkL8in.js";import"./activeStyles-DxQuOQvy.js";import"./SetGraphicalItem-Cko4JjLQ.js";import"./getZIndexFromUnknown-BNqdbttp.js";import"./useEffectiveDataKey-BMnCc46X.js";import"./getMaxDotSize-BxN60S30.js";import"./Curve-BM9wnBbj.js";import"./step-p4_Ei4XC.js";import"./path-BBMZd4YL.js";import"./ActivePoints-2kUBsfpU.js";import"./Dot-DKWELDXI.js";import"./Symbols-DMFoDkW7.js";import"./symbol-4w79xjWe.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-QUUtrqcf.js";import"./Sector-2ybbEZ1Y.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
