import{R as t}from"./iframe-B6H3bphw.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CZ4qZtH5.js";import{R as l}from"./zIndexSlice-J6Ddc4B9.js";import{C as x}from"./ComposedChart-ZQueJczr.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B59RpTvr.js";import{L as a}from"./Line-BjUBgBRj.js";import{X as c}from"./XAxis-DHpxDDqE.js";import{T as g}from"./Tooltip-DqHOOFLk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D3W1MoZg.js";import"./get-DkFe6FfX.js";import"./Label-Dq7RYP-P.js";import"./Text-avaXX_eO.js";import"./ZIndexLayer-DkCKluOn.js";import"./index-7ythTWwE.js";import"./index-CKQTIciX.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C3tSrBxi.js";import"./redux-toolkit.esm-CrNW_Pka.js";import"./axisSelectors-mOZs4BA2.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bl-VEB1k.js";import"./tags-1ets24TJ.js";import"./Layer-BiZ52Bcs.js";import"./types-Cm_FJQL_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DvqmGiCd.js";import"./index-CwD4oQL-.js";import"./index-Dt7RZCgn.js";import"./RechartsWrapper-DpkwEj6E.js";import"./index-BUKCsSym.js";import"./fillDefinitions-BQVlUd8F.js";import"./CartesianChart-ovhYKs8Y.js";import"./chartDataContext-Dq_yJGbk.js";import"./CategoricalChart-BmXx5Csf.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DefNvLNy.js";import"./Rectangle-BGKWef3p.js";import"./useAnimationId-BqCcgd1u.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-wgwY1PVx.js";import"./tooltipContext-N4BwME3m.js";import"./ErrorBarContext-BJndqQb5.js";import"./activeStyles-D7MF3caF.js";import"./SetGraphicalItem-CroY5ty6.js";import"./getZIndexFromUnknown-wZA-KSsI.js";import"./useEffectiveDataKey-Bwe9h3Y1.js";import"./getRadiusAndStrokeWidthFromDot-BeOMHC_j.js";import"./Curve-PbBjn3nF.js";import"./step-POVQIkmF.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B_iBUcLG.js";import"./Dot-B4CN4eaU.js";import"./Symbols-DbJt5h_4.js";import"./symbol-DDbwp39S.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CpCSDtQx.js";import"./Sector-CCrNmWFW.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
