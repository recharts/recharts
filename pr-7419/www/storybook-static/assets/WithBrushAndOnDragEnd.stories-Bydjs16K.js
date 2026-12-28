import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as g,j as i}from"./zIndexSlice-D8mr-6Ij.js";import{n as e,t as o}from"./Brush-D1XqLRIC.js";import{n as s,t as c}from"./Bar-DQL-2ylI.js";import{n as l,t as u}from"./XAxis-B5qITNmE.js";import{n as d,t as f}from"./YAxis-4xUMCS3q.js";import{n as p,t as m}from"./BarChart-BrkAUh0o.js";import{n as h,r}from"./Time---CIWj0h.js";var _,v,y,b;function x(){return(x=n((()=>{_=a(t()),e(),i(),s(),p(),l(),d(),r(),v={title:`Examples/cartesian/Bar/With Brush and onDragEnd`},y={render:()=>{let[a,n]=_.useState({startIndex:0,endIndex:h.length-1});return _.createElement(`div`,{style:{width:`100%`,height:`calc(100% - 84px)`}},_.createElement(`div`,null,`Start index:`,a.startIndex),_.createElement(`div`,null,`End index:`,a.endIndex),_.createElement(g,null,_.createElement(m,{data:h},_.createElement(u,{dataKey:`value`}),_.createElement(f,null),_.createElement(o,{dataKey:`name`,height:30,onDragEnd:a=>{n(a)}}),_.createElement(c,{dataKey:`value`}))))}},b=[`WithBrushAndOnDragEnd`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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