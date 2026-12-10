import{R as t}from"./iframe-DS1fZYF6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DSt__zlr.js";import{R as l}from"./zIndexSlice-BeXbZeGj.js";import{C as x}from"./ComposedChart-DEDXnAxQ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DOR97duc.js";import{L as a}from"./Line-kfSEtV1f.js";import{X as c}from"./XAxis-B71-i0lc.js";import{T as g}from"./Tooltip-C7oMCrLt.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOxrhL6E.js";import"./get-DkFe6FfX.js";import"./Label--l1UIQ2J.js";import"./Text-OtWBymkd.js";import"./ZIndexLayer-DO6K1oZd.js";import"./index-BN-r06z_.js";import"./index-BxwMzujP.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DY-bnukm.js";import"./redux-toolkit.esm-CyU3hPm5.js";import"./axisSelectors-BQOheo3c.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CZ4zlsyU.js";import"./tags-1ets24TJ.js";import"./Layer-DqkZtvEx.js";import"./types-B6ZDUSVk.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BofJolw5.js";import"./index-BZ2PwgYA.js";import"./index-5sGqD_Pr.js";import"./RechartsWrapper-CJU5Czwl.js";import"./index-DA1kX8uz.js";import"./fillDefinitions-ByTqjnTx.js";import"./CartesianChart-BLWRgeD2.js";import"./chartDataContext-DuhrhVf8.js";import"./CategoricalChart-l2tQF27M.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-PgKXvBks.js";import"./Rectangle-B5hr9-ZW.js";import"./useAnimationId-BypsWwwr.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BqwbUyoQ.js";import"./tooltipContext-D3wGIlop.js";import"./ErrorBarContext-plvCjCr6.js";import"./activeStyles-z-7cDiqk.js";import"./SetGraphicalItem-DbCnH6yI.js";import"./getZIndexFromUnknown-DLSFFWVd.js";import"./useEffectiveDataKey-DGqIYHM2.js";import"./getRadiusAndStrokeWidthFromDot-DT8jewp0.js";import"./Curve-BDxkGL-Y.js";import"./step-BXffZqAw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DGnmgM1c.js";import"./Dot-R64criRa.js";import"./Symbols-BRXcdJDJ.js";import"./symbol-BwDd_AQu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BiXWszls.js";import"./Sector-DcHE7r-g.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
