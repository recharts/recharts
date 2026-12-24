import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cv1snl0U.js";import{A as r,j as i}from"./zIndexSlice-DSKZ2-Lu.js";import{n as a,t as o}from"./Brush-BZePkZSj.js";import{n as s,t as c}from"./Bar-BdKIwoIZ.js";import{n as l,t as u}from"./XAxis-CAo8LIpq.js";import{n as d,t as f}from"./YAxis-BqrZMWPp.js";import{n as p,t as m}from"./BarChart-DvXl0F2O.js";import{n as h,r as g}from"./Time-DWVY4Kpa.js";var _,v,y,b;function x(){return(x=t((()=>{_=e(n()),a(),i(),s(),p(),l(),d(),g(),v={title:`Examples/cartesian/Bar/With Brush and onDragEnd`},y={render:()=>{let[e,t]=_.useState({startIndex:0,endIndex:h.length-1});return _.createElement(`div`,{style:{width:`100%`,height:`calc(100% - 84px)`}},_.createElement(`div`,null,`Start index:`,e.startIndex),_.createElement(`div`,null,`End index:`,e.endIndex),_.createElement(r,null,_.createElement(m,{data:h},_.createElement(u,{dataKey:`value`}),_.createElement(f,null),_.createElement(o,{dataKey:`name`,height:30,onDragEnd:e=>{t(e)}}),_.createElement(c,{dataKey:`value`}))))}},b=[`WithBrushAndOnDragEnd`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as WithBrushAndOnDragEnd,b as __namedExportsOrder,v as default};