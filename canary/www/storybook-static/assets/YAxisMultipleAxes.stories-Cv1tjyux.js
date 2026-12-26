import{R as t}from"./iframe-B_T8oiap.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BF7lj1V_.js";import{R as l}from"./zIndexSlice-Cy51zyhH.js";import{C as x}from"./ComposedChart-DFQasZck.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CBJWTkOh.js";import{L as a}from"./Line-DLeinRib.js";import{X as c}from"./XAxis-CI0scMAn.js";import{T as g}from"./Tooltip-Fv7TtoYr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-5JyEowAG.js";import"./get-DkFe6FfX.js";import"./Label-Dy4mTb6g.js";import"./Text-DpWcIPGL.js";import"./ZIndexLayer-DtTSTPym.js";import"./index-Ds1L3icu.js";import"./index-DSyMctSv.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BNFU40U4.js";import"./redux-toolkit.esm-BTn8A5Ow.js";import"./axisSelectors-DtdxGdo6.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-C0mhQSHX.js";import"./tags-1ets24TJ.js";import"./Layer-Beb9BqRQ.js";import"./types-DRV8myEZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-4WQ_SjJJ.js";import"./index-BQ2I9uWl.js";import"./index-BZqANZam.js";import"./RechartsWrapper-DqM8jpqb.js";import"./index-DpEyy-uS.js";import"./fillDefinitions-9HCqSvbr.js";import"./CartesianChart-DKJsM8RO.js";import"./chartDataContext-irrMg7K6.js";import"./CategoricalChart-CjYPGDut.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTUFyOWQ.js";import"./Rectangle-B0VyCn-H.js";import"./useAnimationId-B6XmN604.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DrF1q3pd.js";import"./tooltipContext-BOZEt6C_.js";import"./ErrorBarContext-BkvMHWYA.js";import"./activeStyles-Da8bm1yp.js";import"./SetGraphicalItem-DjjVh0Lw.js";import"./getZIndexFromUnknown-C-le9Mcu.js";import"./useEffectiveDataKey-BcGwRxK3.js";import"./Curve-B5s91Vh3.js";import"./step-BmiPDFOy.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bz1b0uV4.js";import"./Dot-fKixnhvk.js";import"./Symbols-Ga-fGo6S.js";import"./symbol-DjzGOr6K.js";import"./useIsDotOffScreen-j97FCFZB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BGH2mMq8.js";import"./Sector-3JzNY6Oa.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
