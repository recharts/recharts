import{R as t}from"./iframe-BBMbOc_X.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-dk9GR8n9.js";import{R as l}from"./zIndexSlice-C-j-ysJz.js";import{C as x}from"./ComposedChart-D_NIzrbX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Cv7Fn6DO.js";import{L as a}from"./Line-K7xr-BZ3.js";import{X as c}from"./XAxis-CdrPk8fy.js";import{T as g}from"./Tooltip-B5cT-2Tj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-9y4Smr01.js";import"./get-DkFe6FfX.js";import"./Label-BbpM34ay.js";import"./Text-GVbWBXYP.js";import"./ZIndexLayer-BMpDpCdI.js";import"./index-yQOiBYZs.js";import"./index-BhjLNdLK.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-Ciz-inVK.js";import"./redux-toolkit.esm-8MmnZXzc.js";import"./zoomAnimationRegistry-DCoLqKzc.js";import"./renderedTicksSlice-BnoezkN7.js";import"./index-BucAuAh5.js";import"./index-C8vAM4Xc.js";import"./axisSelectors-Cc7XTECD.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BeTziRrJ.js";import"./tags-1ets24TJ.js";import"./Layer-B2ym0fDq.js";import"./types-Cn4iB_4h.js";import"./getTicks-DdQz47DB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BPH3aO2D.js";import"./index-kpHcLiKp.js";import"./fillDefinitions-C23xpR-Q.js";import"./CartesianChart-Dd3zim4H.js";import"./chartDataContext-CsbOtlDt.js";import"./CategoricalChart-BUMWNF8C.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CNdncmw2.js";import"./Rectangle-DRr31MY1.js";import"./useAnimationId-ZnFjz7QQ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNfBFQwZ.js";import"./tooltipContext-1i8jlTrr.js";import"./ErrorBarContext-GZKJQxyj.js";import"./activeRowSelectors-cVC4HbuP.js";import"./activeStyles-CuvKckgj.js";import"./SetGraphicalItem-5JCDKTz-.js";import"./getZIndexFromUnknown-DYoAQ-Uf.js";import"./useEffectiveDataKey-ByTwycxx.js";import"./combineBarPosition-0kbRj0H-.js";import"./Curve-CFL6tDTd.js";import"./step-soJO17g7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CROGgONT.js";import"./Dot-CX-60fUB.js";import"./Symbols-BbIA_1kw.js";import"./symbol-GHnEWM3n.js";import"./useIsDotOffScreen-CIxKPGlo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BRCDao09.js";import"./Sector-DNbCt4kk.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
